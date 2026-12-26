import React, { useState } from 'react';
import { Box, Text, useInput } from 'ink';
import * as path from 'path';
import { spawn } from 'child_process';
import clipboardy from 'clipboardy';
import { theme } from '../theme.js';
import { KeyHint } from '../components/ui/KeyHint.js';
import { Layout } from '../components/ui/Layout.js';
import type { IDownloadResult } from '@nazzel/domain/types.js';

export interface CompletedScreenProps {
  title?: string | undefined;
  result: IDownloadResult | null;
  onRestart: () => void;
  onQuit: () => void;
}

function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(2)} MB`;
}

function formatDuration(seconds: number | null): string {
  if (seconds === null) {
    return 'Unknown duration';
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function openFileLocation(filePath: string): boolean {
  try {
    const platform = process.platform;
    if (platform === 'win32') {
      const child = spawn('explorer.exe', [`/select,${filePath}`], {
        detached: true,
        stdio: 'ignore',
      });
      child.unref();
      return true;
    } else if (platform === 'darwin') {
      const child = spawn('open', ['-R', filePath], { detached: true, stdio: 'ignore' });
      child.unref();
      return true;
    } else {
      const child = spawn('xdg-open', [path.dirname(filePath)], {
        detached: true,
        stdio: 'ignore',
      });
      child.unref();
      return true;
    }
  } catch {
    return false;
  }
}

export function CompletedScreen({ title, result, onRestart, onQuit }: CompletedScreenProps) {
  const [toast, setToast] = useState<string | null>(null);

  useInput((input, key) => {
    if (key.return || input === 'r') {
      onRestart();
    } else if (key.escape || input === 'q') {
      onQuit();
    } else if (input === 'o' && result?.filePath) {
      const opened = openFileLocation(result.filePath);
      setToast(opened ? 'Opened folder in file manager.' : 'Could not open folder.');
    } else if (input === 'c' && result?.filePath) {
      try {
        clipboardy.writeSync(result.filePath);
        setToast('File path copied to clipboard.');
      } catch {
        setToast('Could not access clipboard.');
      }
    }
  });

  return (
    <Layout
      title="COMPLETED"
      subtitle="Download Finished"
      footer={
        <KeyHint
          keys={[
            { key: 'Enter/r', label: 'New Download' },
            { key: 'o', label: 'Open Folder' },
            { key: 'c', label: 'Copy Path' },
            { key: 'q', label: 'Quit' },
          ]}
        />
      }
    >
      <Box marginY={1} flexDirection="column">
        <Box marginBottom={1}>
          <Text color={theme.success} bold>
            [DONE]{' '}
          </Text>
          <Text color={theme.text} bold>
            {title || 'Download Complete'}
          </Text>
        </Box>

        {result && (
          <Box flexDirection="column">
            <Text color={theme.muted}>
              Path: <Text color={theme.primary}>{result.filePath}</Text>
            </Text>
            <Text color={theme.muted}>
              Size: <Text color={theme.text}>{formatBytes(result.fileSize)}</Text>
            </Text>
            <Text color={theme.muted}>
              Duration: <Text color={theme.text}>{formatDuration(result.duration)}</Text>
            </Text>
            <Text color={theme.muted}>
              Verified:{' '}
              <Text color={result.verified ? theme.success : theme.error} bold>
                {result.verified ? 'Yes' : 'No'}
              </Text>
            </Text>
          </Box>
        )}

        {toast && (
          <Box marginTop={1}>
            <Text color={theme.success}>{toast}</Text>
          </Box>
        )}
      </Box>
    </Layout>
  );
}
