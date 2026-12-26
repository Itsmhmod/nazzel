import React, { useEffect, useState } from 'react';
import { Box, Text, useInput } from 'ink';
import clipboardy from 'clipboardy';
import { theme } from '../theme.js';
import { KeyHint } from '../components/ui/KeyHint.js';
import { Layout } from '../components/ui/Layout.js';
import { useTerminalSize } from '../hooks/useTerminalSize.js';
import type { IHistoryManager } from '../../application/interfaces/IHistoryManager.js';
import type { IHistoryEntry } from '../../domain/types.js';

export interface HistoryScreenProps {
  historyManager: IHistoryManager;
  onClose: () => void;
  onRedownload?: (url: string) => void;
}

export function HistoryScreen({ historyManager, onClose, onRedownload }: HistoryScreenProps) {
  const [records, setRecords] = useState<IHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const { columns, rows } = useTerminalSize();

  useEffect(() => {
    historyManager
      .readAll()
      .then((data) => {
        const sorted = data.sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
        );
        setRecords(sorted);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load history');
        setLoading(false);
      });
  }, [historyManager]);

  const pageSize = Math.max(5, Math.min(12, rows - 10));

  useInput((input, key) => {
    if (key.escape || input === 'q' || input === 'h') {
      onClose();
    } else if (key.upArrow || input === 'k') {
      setSelectedIndex((prev) => Math.max(0, prev - 1));
      setToast(null);
    } else if (key.downArrow || input === 'j') {
      setSelectedIndex((prev) => Math.min(Math.max(0, records.length - 1), prev + 1));
      setToast(null);
    } else if (key.return && records[selectedIndex]?.url && onRedownload) {
      onRedownload(records[selectedIndex]!.url);
    } else if (input === 'c' && records[selectedIndex]?.url) {
      try {
        clipboardy.writeSync(records[selectedIndex]!.url);
        setToast('URL copied to clipboard.');
      } catch {
        setToast('Could not access clipboard.');
      }
    }
  });

  const offset = Math.max(
    0,
    Math.min(selectedIndex - Math.floor(pageSize / 2), Math.max(0, records.length - pageSize)),
  );
  const visibleRecords = records.slice(offset, offset + pageSize);

  return (
    <Layout
      title="HISTORY"
      subtitle={`${records.length} Downloads`}
      footer={
        <KeyHint
          keys={[
            { key: 'Up/Down', label: 'Select' },
            ...(onRedownload ? [{ key: 'Enter', label: 'Re-download' }] : []),
            { key: 'c', label: 'Copy URL' },
            { key: 'q', label: 'Back' },
          ]}
        />
      }
    >
      <Box flexDirection="column" marginY={1}>
        {toast && (
          <Box marginBottom={1}>
            <Text color={theme.success}>{toast}</Text>
          </Box>
        )}

        {loading && <Text color={theme.info}>Loading history...</Text>}
        {error && <Text color={theme.error}>Error: {error}</Text>}
        {!loading && !error && records.length === 0 && (
          <Text color={theme.muted}>No downloads yet.</Text>
        )}

        {!loading && !error && records.length > 0 && (
          <Box flexDirection="column">
            {visibleRecords.map((r, i) => {
              const absIdx = offset + i;
              const isSelected = absIdx === selectedIndex;
              const dateStr = new Date(r.timestamp).toLocaleDateString();
              const statusColor =
                r.status === 'completed'
                  ? theme.success
                  : r.status === 'failed'
                    ? theme.error
                    : theme.warning;
              const statusTag =
                r.status === 'completed' ? '[DONE]' : r.status === 'failed' ? '[FAIL]' : '[STOP]';

              const titleWidth = Math.max(14, Math.min(48, columns - 32));
              let titleStr =
                r.title && r.title !== 'Metadata Resolution Pending' ? r.title : r.url || 'Unknown';
              if (titleStr.length > titleWidth) {
                titleStr = titleStr.slice(0, titleWidth - 3) + '...';
              }

              return (
                <Box key={r.id || absIdx}>
                  <Text color={isSelected ? theme.primary : theme.muted} bold={isSelected}>
                    {isSelected ? '> ' : '  '}
                  </Text>
                  <Box width={7}>
                    <Text color={statusColor} bold>
                      {statusTag}
                    </Text>
                  </Box>
                  <Box width={12}>
                    <Text color={theme.muted}>{dateStr}</Text>
                  </Box>
                  <Text color={isSelected ? theme.text : theme.muted} bold={isSelected}>
                    {titleStr}
                  </Text>
                </Box>
              );
            })}
          </Box>
        )}
      </Box>
    </Layout>
  );
}
