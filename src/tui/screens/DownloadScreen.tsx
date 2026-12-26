import React from 'react';
import { Box, Text, useInput } from 'ink';
import { theme } from '../theme.js';
import { ProgressBar } from '../components/ui/ProgressBar.js';
import { KeyHint } from '../components/ui/KeyHint.js';
import { Layout } from '../components/ui/Layout.js';
import { Spinner } from '../components/ui/Spinner.js';
import { useTerminalSize } from '../hooks/useTerminalSize.js';
import type { IDownloadProgress } from '@nazzel/domain/types.js';

export interface DownloadScreenProps {
  title?: string | undefined;
  progress: IDownloadProgress | null;
  onCancel: () => void;
}

function formatBytes(bytes: number | null): string {
  if (bytes === null) {
    return '--';
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1024) {
    return `${(mb / 1024).toFixed(2)} GB`;
  }
  return `${mb.toFixed(2)} MB`;
}

function formatEta(seconds: number | null): string {
  if (seconds === null) {
    return '--:--';
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function DownloadScreen({ title, progress, onCancel }: DownloadScreenProps) {
  const { columns } = useTerminalSize();

  useInput((input, key) => {
    if (key.escape || input === 'q') {
      onCancel();
    }
  });

  const pct = progress?.percent ?? 0;
  const speed = progress?.speed ?? 'Calculating...';
  const downloaded = formatBytes(progress?.downloaded ?? null);
  const total = formatBytes(progress?.total ?? null);
  const eta = formatEta(progress?.eta ?? null);
  const phase = progress?.phase ?? 'downloading';

  const barWidth = Math.max(20, Math.min(54, columns - 16));

  return (
    <Layout
      title="DOWNLOADING"
      subtitle={title || 'Media File'}
      footer={<KeyHint keys={[{ key: 'q', label: 'Cancel' }]} />}
    >
      <Box marginY={1} flexDirection="column">
        {phase === 'merging' || phase === 'converting' ? (
          <Box>
            <Spinner />
            <Text color={theme.accent} bold>
              {' '}
              Processing media (merging/converting)...
            </Text>
          </Box>
        ) : (
          <Box flexDirection="column">
            <Box marginBottom={1}>
              <Text color={theme.text} bold>
                {title || 'Media File'}
              </Text>
            </Box>

            <Box marginBottom={1}>
              <ProgressBar percent={pct} width={barWidth} />
              <Text color={theme.primary} bold>
                {' '}
                {pct.toFixed(1)}%
              </Text>
            </Box>

            <Box>
              <Text color={theme.muted}>Speed: </Text>
              <Text color={theme.success} bold>
                {speed}
              </Text>
              <Text color={theme.borderDim}> | </Text>
              <Text color={theme.muted}>Size: </Text>
              <Text color={theme.text}>
                {downloaded} / {total}
              </Text>
              <Text color={theme.borderDim}> | </Text>
              <Text color={theme.highlight} bold>
                ETA: {eta}
              </Text>
            </Box>
          </Box>
        )}
      </Box>
    </Layout>
  );
}
