import React, { useMemo, useState } from 'react';
import { Box, Text, useInput } from 'ink';
import { theme } from '../theme.js';
import { SelectList } from '../components/ui/SelectList.js';
import { KeyHint } from '../components/ui/KeyHint.js';
import { Layout } from '../components/ui/Layout.js';
import { useTerminalSize } from '../hooks/useTerminalSize.js';
import type { IMediaInfo, IMediaFormat } from '@nazzel/domain/types.js';

export interface FormatSelectionScreenProps {
  mediaInfo: IMediaInfo;
  onSelect: (formatId: string) => void;
  onCancel: () => void;
}

type FilterTab = 'all' | 'video' | 'audio';
const TABS: Array<{ id: FilterTab; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'video', label: 'Video' },
  { id: 'audio', label: 'Audio' },
];

function formatSize(bytes: number | null): string {
  if (bytes === null || bytes <= 0) {
    return '   --   ';
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1024) {
    return `${(mb / 1024).toFixed(2)} GB`;
  }
  return `${mb.toFixed(1)} MB`;
}

function formatDuration(seconds: number | null | undefined): string {
  if (!seconds || seconds <= 0) {
    return '';
  }
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function FormatSelectionScreen({
  mediaInfo,
  onSelect,
  onCancel,
}: FormatSelectionScreenProps) {
  const { rows } = useTerminalSize();
  const [tabIndex, setTabIndex] = useState(0);
  const activeTab = TABS[tabIndex]!.id;

  useInput((input, key) => {
    if (key.tab) {
      setTabIndex((prev) => (prev + 1) % TABS.length);
    } else if (input === 'a') {
      onSelect('bestaudio/best');
    }
  });

  const items = useMemo(() => {
    const sorted = [...mediaInfo.formats].sort((a, b) => {
      if (!a.isAudioOnly && !a.isVideoOnly && (b.isAudioOnly || b.isVideoOnly)) {
        return -1;
      }
      if (!b.isAudioOnly && !b.isVideoOnly && (a.isAudioOnly || a.isVideoOnly)) {
        return 1;
      }
      return (b.filesize || 0) - (a.filesize || 0);
    });

    const filtered = sorted.filter((f) => {
      if (activeTab === 'audio') {
        return f.isAudioOnly;
      }
      if (activeTab === 'video') {
        return !f.isAudioOnly;
      }
      return true;
    });

    const createOption = (f: IMediaFormat | null) => {
      if (!f) {
        return {
          label: 'Best Quality (Auto)',
          value: 'best',
          element: (
            <Box>
              <Box width={9}>
                <Text color={theme.primary} bold>
                  [AUTO]
                </Text>
              </Box>
              <Text color={theme.text} bold>
                Best Quality (Auto-merged)
              </Text>
            </Box>
          ),
        };
      }

      const sizeStr = formatSize(f.filesize).padStart(10);
      const extStr = f.ext.toUpperCase().padEnd(6);
      let tag = '[VIDEO]';
      let tagColor: string = theme.success;
      let resStr = (f.resolution || 'N/A').padEnd(11);

      if (f.isAudioOnly) {
        tag = '[AUDIO]';
        tagColor = theme.warning;
        resStr = (f.tbr ? `${Math.round(f.tbr)}k` : 'Audio').padEnd(11);
      } else if (f.isVideoOnly) {
        tag = '[V-ONLY]';
        tagColor = theme.accent;
      }

      return {
        label: f.formatId,
        value: f.formatId,
        element: (
          <Box>
            <Box width={9}>
              <Text color={tagColor} bold>
                {tag}
              </Text>
            </Box>
            <Box width={12}>
              <Text color={theme.text}>{resStr}</Text>
            </Box>
            <Box width={7}>
              <Text color={theme.muted}>{extStr}</Text>
            </Box>
            <Text color={theme.highlight}>{sizeStr}</Text>
          </Box>
        ),
      };
    };

    const baseList = filtered.map(createOption);
    if (activeTab === 'audio') {
      return [
        {
          label: 'Best Audio Only',
          value: 'bestaudio/best',
          element: (
            <Box>
              <Box width={9}>
                <Text color={theme.warning} bold>
                  [AUDIO]
                </Text>
              </Box>
              <Text color={theme.text} bold>
                Best Audio Quality (Auto)
              </Text>
            </Box>
          ),
        },
        ...baseList,
      ];
    }

    return [createOption(null), ...baseList];
  }, [mediaInfo, activeTab]);

  const dur = formatDuration(mediaInfo.duration);
  const visibleCount = Math.max(5, Math.min(12, rows - 11));

  return (
    <Layout
      title="FORMAT SELECTION"
      subtitle={mediaInfo.title || 'Unknown Title'}
      footer={
        <KeyHint
          keys={[
            { key: 'Up/Down', label: 'Move' },
            { key: 'Enter', label: 'Download' },
            { key: 'Tab', label: 'Filter' },
            { key: 'a', label: 'Audio Only' },
            { key: 'Esc', label: 'Back' },
          ]}
        />
      }
    >
      <Box flexDirection="column" marginBottom={1}>
        <Text color={theme.text} bold>
          {mediaInfo.title || 'Unknown Title'}
        </Text>
        {(mediaInfo.uploader || dur) && (
          <Text color={theme.muted}>
            {mediaInfo.uploader ? mediaInfo.uploader : ''}
            {mediaInfo.uploader && dur ? '  |  ' : ''}
            {dur ? dur : ''}
          </Text>
        )}
      </Box>

      {/* Filter Tabs */}
      <Box marginBottom={1}>
        <Text color={theme.muted}>Filter: </Text>
        {TABS.map((tab, idx) => {
          const isSelected = idx === tabIndex;
          return (
            <Box key={tab.id} marginRight={2}>
              <Text color={isSelected ? theme.primary : theme.muted} bold={isSelected}>
                {isSelected ? `[ ${tab.label} ]` : tab.label}
              </Text>
            </Box>
          );
        })}
      </Box>

      {/* Format List */}
      <Box flexDirection="column">
        <SelectList
          key={activeTab}
          items={items}
          onSelect={(item) => onSelect(item.value)}
          onCancel={onCancel}
          visibleRows={visibleCount}
        />
      </Box>
    </Layout>
  );
}
