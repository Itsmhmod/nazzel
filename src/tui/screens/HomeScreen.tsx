import React, { useState, useEffect } from 'react';
import { Box, Text, useInput } from 'ink';
import clipboardy from 'clipboardy';
import { theme } from '../theme.js';
import { KeyHint } from '../components/ui/KeyHint.js';
import { Layout } from '../components/ui/Layout.js';
import { TextInput } from '../components/ui/TextInput.js';
import { useTerminalSize } from '../hooks/useTerminalSize.js';

export type QuickDownloadMode = 'interactive' | 'quick-video' | 'quick-audio';

export interface HomeScreenProps {
  onSubmit: (url: string, mode?: QuickDownloadMode) => void;
  onShowDiagnostics: () => void;
  onShowHistory: () => void;
  onQuit: () => void;
}

const MODES: Array<{ id: QuickDownloadMode; label: string }> = [
  { id: 'interactive', label: 'Choose Format' },
  { id: 'quick-video', label: 'Quick Video' },
  { id: 'quick-audio', label: 'Quick Audio' },
];

export function HomeScreen({
  onSubmit,
  onShowDiagnostics,
  onShowHistory,
  onQuit,
}: HomeScreenProps) {
  const [url, setUrl] = useState('');
  const [clipboardDetected, setClipboardDetected] = useState(false);
  const [modeIndex, setModeIndex] = useState(0);
  const { columns } = useTerminalSize();

  const currentMode = MODES[modeIndex]!;

  useEffect(() => {
    try {
      const text = clipboardy.readSync();
      if (text && /^https?:\/\//i.test(text.trim())) {
        setUrl(text.trim());
        setClipboardDetected(true);
      }
    } catch {
      // Ignore clipboard read errors in headless environments
    }
  }, []);

  useInput((input, key) => {
    if (key.tab) {
      setModeIndex((prev) => (prev + 1) % MODES.length);
      return;
    }
    if (url.length === 0) {
      if (key.escape || input === 'q') {
        onQuit();
      } else if (input === 'd') {
        onShowDiagnostics();
      } else if (input === 'h') {
        onShowHistory();
      }
    } else if (key.escape) {
      onQuit();
    }
  });

  const inputWidth = Math.max(30, Math.min(72, columns - 6));

  return (
    <Layout
      title="NAZZEL"
      subtitle="Terminal Media Downloader"
      footer={
        <KeyHint
          keys={[
            { key: 'Enter', label: currentMode.id === 'interactive' ? 'Analyze' : 'Download' },
            { key: 'Tab', label: 'Mode' },
            { key: 'Ctrl+U', label: 'Clear' },
            { key: 'h', label: 'History' },
            { key: 'd', label: 'Doctor' },
            { key: 'q', label: 'Quit' },
          ]}
        />
      }
    >
      <Box flexDirection="column" marginY={1}>
        {/* Mode Selector */}
        <Box marginBottom={1}>
          <Text color={theme.muted}>Mode: </Text>
          {MODES.map((m, idx) => {
            const active = idx === modeIndex;
            return (
              <Box key={m.id} marginRight={2}>
                <Text color={active ? theme.primary : theme.muted} bold={active}>
                  {active ? `[ ${m.label} ]` : m.label}
                </Text>
              </Box>
            );
          })}
        </Box>

        {/* URL Input */}
        <Box marginBottom={0}>
          <Text color={theme.text} bold>
            Enter media URL:
          </Text>
          {clipboardDetected && url.length > 0 && (
            <Text color={theme.success}> (from clipboard)</Text>
          )}
        </Box>

        <Box marginTop={1}>
          <TextInput
            value={url}
            onChange={(val) => {
              setUrl(val);
              if (val.length === 0) {
                setClipboardDetected(false);
              }
            }}
            onSubmit={(val) => {
              const trimmed = val.trim();
              if (trimmed.length > 0) {
                if (currentMode.id === 'interactive') {
                  onSubmit(trimmed);
                } else {
                  onSubmit(trimmed, currentMode.id);
                }
              }
            }}
            placeholder="https://youtube.com/watch?v=..."
            width={inputWidth}
          />
        </Box>
      </Box>
    </Layout>
  );
}
