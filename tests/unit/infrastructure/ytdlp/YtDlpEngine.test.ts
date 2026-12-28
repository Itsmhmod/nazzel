import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Mocked } from 'vitest';
import { YtDlpEngine } from '@nazzel/infrastructure/ytdlp/YtDlpEngine.js';
import { YtDlpOutputParser } from '@nazzel/infrastructure/ytdlp/YtDlpOutputParser.js';
import type { IProcessRunner } from '@nazzel/application/interfaces/IProcessRunner.js';

describe('YtDlpEngine', () => {
  let runner: Mocked<IProcessRunner>;
  let engine: YtDlpEngine;

  beforeEach(() => {
    runner = {
      run: vi.fn(),
      spawn: vi.fn(),
    } as any;
    engine = new YtDlpEngine(runner, 'yt-dlp');
  });

  describe('analyze()', () => {
    it('parses valid metadata JSON', async () => {
      runner.run.mockResolvedValueOnce({
        exitCode: 0,
        stdout: JSON.stringify({
          id: '123',
          title: 'Test Video',
          webpage_url: 'https://test.com',
          duration: 100,
          formats: [
            { format_id: '137', ext: 'mp4', format_note: '1080p', vcodec: 'avc1', acodec: 'none' },
            {
              format_id: '140',
              ext: 'm4a',
              format_note: 'audio only',
              vcodec: 'none',
              acodec: 'aac',
            },
          ],
        }),
        stderr: '',
      });

      const info = await engine.analyze('https://test.com');

      expect(info.id).toBe('123');
      expect(info.title).toBe('Test Video');
      expect(info.duration).toBe(100);
      expect(info.formats).toHaveLength(2);
      expect(info.formats[0]?.isVideoOnly).toBe(true);
      expect(info.formats[1]?.isAudioOnly).toBe(true);
    });

    it('throws EXTRACTOR_FAILURE if process fails', async () => {
      runner.run.mockResolvedValueOnce({
        exitCode: 1,
        stdout: '',
        stderr: 'ERROR: Unsupported URL',
      });

      await expect(engine.analyze('https://test.com')).rejects.toThrowError(
        expect.objectContaining({ code: 'EXTRACTOR_FAILURE' }),
      );
    });
    it('passes jsRuntimeBin explicitly when provided', async () => {
      runner.run.mockResolvedValueOnce({
        exitCode: 0,
        stdout: JSON.stringify({ id: '123', formats: [] }),
        stderr: '',
      });

      const explicitEngine = new YtDlpEngine(runner, 'yt-dlp', undefined, '/path/to/deno');
      await explicitEngine.analyze('https://test.com');

      expect(runner.run).toHaveBeenCalledWith(
        expect.objectContaining({
          args: expect.arrayContaining(['--js-runtimes', 'deno:/path/to/deno']),
        }),
      );
    });

    it('auto-detects playlist URLs and parses playlistItems with --flat-playlist', async () => {
      runner.run.mockResolvedValueOnce({
        exitCode: 0,
        stdout: JSON.stringify({
          _type: 'playlist',
          id: 'PL123',
          title: 'My Awesome Playlist',
          extractor: 'youtube:tab',
          uploader: 'Channel One',
          entries: [
            { id: 'vid1', title: 'First Video', duration: 120, url: 'vid1' },
            {
              id: 'vid2',
              title: 'Second Video',
              duration: 240,
              webpage_url: 'https://www.youtube.com/watch?v=vid2',
            },
          ],
        }),
        stderr: '',
      });

      const info = await engine.analyze('https://www.youtube.com/playlist?list=PL123');

      expect(runner.run).toHaveBeenCalledWith(
        expect.objectContaining({
          args: expect.arrayContaining(['--flat-playlist', '--dump-single-json']),
        }),
      );
      expect(info.isPlaylist).toBe(true);
      expect(info.playlistCount).toBe(2);
      expect(info.playlistItems).toHaveLength(2);
      expect(info.playlistItems?.[0]?.url).toBe('https://www.youtube.com/watch?v=vid1');
      expect(info.playlistItems?.[1]?.title).toBe('Second Video');
    });
  });

  describe('Child Argv Safety', () => {
    it('passes options securely and protects against URL option injection', async () => {
      async function* emptyGenerator() {}
      runner.spawn.mockReturnValueOnce(emptyGenerator() as any);

      // Call download with a malicious URL starting with a dash
      const request = { url: '-malicious-option', outputDir: '/out' };
      const generator = engine.download(request, 'dl-1');
      await generator.next().catch(() => {}); // advance to spawn

      expect(runner.spawn).toHaveBeenCalledWith(
        expect.objectContaining({
          bin: 'yt-dlp',
          args: expect.arrayContaining(['--', '-malicious-option']),
        }),
      );

      // Verify the exact shape of args around the URL
      const callArgs = runner.spawn.mock.calls[0]![0].args;
      const doubleDashIndex = callArgs.indexOf('--');
      expect(doubleDashIndex).toBeGreaterThan(-1);

      // The URL MUST be exactly after the double dash
      expect(callArgs[doubleDashIndex + 1]).toBe('-malicious-option');

      // Options like -f should be BEFORE the double dash
      const formatFlagIndex = callArgs.indexOf('-f');
      expect(formatFlagIndex).toBeLessThan(doubleDashIndex);
    });
  });

  describe('Progress & Post-Move Filepath Parsing', () => {
    it('parses Windows NAZZEL_PROGRESS lines with backslashes and NA values', () => {
      const parser = new YtDlpOutputParser();
      const line =
        'NAZZEL_PROGRESS| 42.5%| 3.45MiB/s|12|5242880|NA|12345678|NA|NA|G:\\Downloads\\Course\\01 - Intro [abc].mp4';
      const p = parser.parseProgressLine(line, 'dl-1');
      expect(p).not.toBeNull();
      expect(p?.percent).toBe(42.5);
      expect(p?.speed).toBe('3.45MiB/s');
      expect(p?.eta).toBe(12);
      expect(p?.downloaded).toBe(5242880);
      expect(p?.total).toBe(12345678);
      expect((p as any).activeFile).toBe('G:\\Downloads\\Course\\01 - Intro [abc].mp4');
    });

    it('parses NAZZEL_POST merging phase and NAZZEL_FILEPATH final moved path', () => {
      const parser = new YtDlpOutputParser();
      const post = parser.parseProgressLine('NAZZEL_POST|Merger|started', 'dl-1');
      expect(post?.phase).toBe('merging');
      expect(post?.percent).toBe(99);

      const moved = parser.parseFinalFilePath(
        'NAZZEL_FILEPATH|G:\\Downloads\\My Video [jNQXAC9IVRw].mp4',
      );
      expect(moved).toBe('G:\\Downloads\\My Video [jNQXAC9IVRw].mp4');
    });

    it('parses ffmpeg stderr progress lines during clip trims and HLS downloads', () => {
      const parser = new YtDlpOutputParser();
      const line =
        'frame=  360 fps= 60 q=24.0 size=    2048kB time=00:00:15.00 bitrate=1118.5kbits/s speed=2.0x';
      const p = parser.parseProgressLine(line, 'dl-trim', 30);
      expect(p).not.toBeNull();
      expect(p?.percent).toBe(50);
      expect(p?.speed).toBe('2.0x');
      expect(p?.eta).toBe(8);
    });

    it('builds frame-accurate clip args with unique clip suffix and Arabic numeral normalization', async () => {
      async function* emptyGenerator() {}
      runner.spawn.mockReturnValueOnce(emptyGenerator() as any);

      const gen = engine.download(
        {
          url: 'https://www.youtube.com/watch?v=abc',
          outputDir: '/out',
          clipStart: '٠:١٠',
          clipEnd: '40',
        },
        'dl-clip',
      );
      await gen.next().catch(() => {});

      const callArgs = runner.spawn.mock.calls[0]![0].args;
      expect(callArgs).toContain('--download-sections');
      expect(callArgs).toContain('*0:10-0:40');
      expect(callArgs).toContain('--force-keyframes-at-cuts');
      expect(callArgs).toContain('--force-overwrites');
      expect(callArgs).toContain('--no-quiet');
      const outIdx = callArgs.indexOf('-o');
      expect(callArgs[outIdx + 1]).toContain('[clip 0-10_0-40]');
    });
  });
});
