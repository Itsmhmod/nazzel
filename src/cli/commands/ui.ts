import { Command } from 'commander';
import * as fs from 'fs';
import { spawn } from 'child_process';
import { createCompositionRoot } from '../CompositionRoot.js';
import { startDesktopServer } from '../../desktop/server.js';
import { initLogger } from '@nazzel/shared/logger.js';

function openDesktopWindow(url: string): void {
  if (process.platform === 'win32') {
    const candidates = [
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    ];
    for (const browser of candidates) {
      if (fs.existsSync(browser)) {
        const child = spawn(browser, [`--app=${url}`, '--window-size=1180,780'], {
          detached: true,
          stdio: 'ignore',
        });
        child.unref();
        return;
      }
    }
    const fallback = spawn('cmd', ['/c', 'start', '', url], {
      detached: true,
      stdio: 'ignore',
    });
    fallback.unref();
    return;
  }

  if (process.platform === 'darwin') {
    const child = spawn('open', [url], { detached: true, stdio: 'ignore' });
    child.unref();
    return;
  }

  const child = spawn('xdg-open', [url], { detached: true, stdio: 'ignore' });
  child.unref();
}

export function uiCommand(): Command {
  const cmd = new Command('ui');
  cmd
    .description('Launch the Nazzel Desktop App UI')
    .option('-p, --port <number>', 'Port to bind on 127.0.0.1 (default: 47821)', '47821')
    .option('--no-open', 'Start the server without opening the app window')
    .action(async (options) => {
      initLogger({ level: 'error', tui: false });
      const requestedPort = Number(options.port) || 47821;
      const root = await createCompositionRoot();
      let handle;
      try {
        handle = await startDesktopServer(root, requestedPort);
      } catch {
        // Fallback to ephemeral port if 47821 is already in use
        handle = await startDesktopServer(root, 0);
      }

      process.stdout.write(`Nazzel Desktop App running at ${handle.url}\n`);
      process.stdout.write(`Press Ctrl+C to stop.\n`);

      if (options.open !== false) {
        openDesktopWindow(handle.url);
      }

      const shutdown = async () => {
        await handle.close();
        process.exit(0);
      };
      process.once('SIGINT', () => void shutdown());
      process.once('SIGTERM', () => void shutdown());

      // Keep process alive until terminated
      await new Promise(() => {});
    });

  return cmd;
}
