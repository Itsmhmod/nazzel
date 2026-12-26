import { spawnSync } from 'child_process';
import * as fs from 'fs';

// Mock execPath for lifecycle
Object.defineProperty(process, 'execPath', {
  value: 'C:\\isolated-nazzel\\nazzel.exe',
  writable: false,
});

process.on('unhandledRejection', (r) => { console.error('Unhandled Rejection:', r); });
import('./dist/bundle.mjs').catch(e => { console.error('Caught:', e); });
