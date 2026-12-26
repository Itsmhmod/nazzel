import { describe, it, expect } from 'vitest';
import { execa } from 'execa';
import { join, delimiter } from 'path';
import * as fs from 'fs/promises';
import * as os from 'os';
import { ProcessRunner } from '../../src/infrastructure/process/ProcessRunner.js';

const CLI_PATH = join(process.cwd(), 'dist', 'cli', 'index.js');
const liveIntegrationEnabled = !!process.env['NAZZEL_INTEGRATION'];

describe('Real CLI Download Lifecycle', () => {
  it.skipIf(!liveIntegrationEnabled)(
    'downloads a short test video completely',
    async () => {
      // We use a small generic MP4 since YouTube/GitHub are blocked in this environment
      const TEST_URL =
        'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4';
      const outputDir = join(os.tmpdir(), 'nazzel_test_out_' + Date.now());
      const mockBinDir = join(os.tmpdir(), 'nazzel_test_bin_' + Date.now());
      await fs.mkdir(outputDir, { recursive: true });
      await fs.mkdir(mockBinDir, { recursive: true });

      // Write a cross-platform mock ffprobe so that verification doesn't fail due to missing dependency
      const isWindows = process.platform === 'win32';
      const mockFfprobePath = join(mockBinDir, isWindows ? 'ffprobe.cmd' : 'ffprobe');
      const mockJson =
        '{"format":{"duration":"10","size":"1000000","bit_rate":"800000","format_name":"mp4"},"streams":[]}';
      if (isWindows) {
        await fs.writeFile(mockFfprobePath, `@echo off\necho ${mockJson}\n`);
      } else {
        await fs.writeFile(mockFfprobePath, `#!/bin/sh\necho '${mockJson}'\n`);
        await fs.chmod(mockFfprobePath, 0o755);
      }

      // Ensure our mock ffprobe is in PATH
      const systemPath = process.env['PATH'] || process.env['Path'] || '';
      const env = { ...process.env, PATH: `${mockBinDir}${delimiter}${systemPath}` };

      try {
        // Ensure dependencies are repaired/installed before starting
        await execa('node', [CLI_PATH, 'repair'], { env });

        const { stdout, exitCode } = await execa(
          'node',
          [CLI_PATH, TEST_URL, '--no-tui', '--output', outputDir],
          { env },
        );

        expect(exitCode).toBe(0);

        // Verify that stdout contains NDJSON
        const lines = stdout.split('\n').filter(Boolean);
        const events = lines
          .map((line) => {
            try {
              return JSON.parse(line);
            } catch {
              return null;
            }
          })
          .filter(Boolean);

        const successEvent = events.find((e) => e.type === 'DOWNLOAD_COMPLETED');
        expect(successEvent).toBeDefined();

        // Verify that the output file exists
        const filePath = successEvent.result.filePath;
        expect(filePath).toBeDefined();
        const stats = await fs.stat(filePath);
        expect(stats.isFile()).toBe(true);
        expect(stats.size).toBeGreaterThan(0);
      } finally {
        // Cleanup
        await fs.rm(outputDir, { recursive: true, force: true }).catch(() => {});
        await fs.rm(mockBinDir, { recursive: true, force: true }).catch(() => {});
      }
    },
    120000,
  ); // 120s timeout
});

describe('Argument Safety', () => {
  it('prevents option injection with safe argument passing', async () => {
    // Create a mock executable that just echoes arguments as JSON
    const runner = new ProcessRunner();

    // We can test this by running node to evaluate the args
    const res = await runner.run({
      bin: process.execPath, // node
      args: [
        '-e',
        'console.log(JSON.stringify(process.argv.slice(1)))',
        '--',
        '-leading-dash-url',
        '-f',
        'format-with-dash',
        'C:\\Path With Spaces\\And;Chars',
      ],
    });

    // Assert shell is false implicitly because ProcessRunner enforces it
    expect(res.exitCode).toBe(0);

    // Parse output back from the child
    const parsedArgs = JSON.parse(res.stdout);

    // Ensure args were passed exactly, without shell interpolation splitting the spaces or resolving ;
    // Note: Node's -e consumes the `--` internally, so it doesn't appear in process.argv
    expect(parsedArgs).toEqual([
      '-leading-dash-url',
      '-f',
      'format-with-dash',
      'C:\\Path With Spaces\\And;Chars',
    ]);
  });
});
