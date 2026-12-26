import React from 'react';
import { Box, Text, useInput } from 'ink';
import { theme } from '../theme.js';
import { Spinner } from '../components/ui/Spinner.js';
import { KeyHint } from '../components/ui/KeyHint.js';
import { Layout } from '../components/ui/Layout.js';

export interface AnalyzingScreenProps {
  url: string;
  onCancel: () => void;
}

export function AnalyzingScreen({ url, onCancel }: AnalyzingScreenProps) {
  useInput((input, key) => {
    if (key.escape || input === 'q') {
      onCancel();
    }
  });

  return (
    <Layout
      title="ANALYZING"
      subtitle="Fetching media metadata"
      activeStep="url"
      footer={<KeyHint keys={[{ key: 'Esc/q', label: 'Cancel' }]} />}
    >
      <Box paddingX={2} marginY={2} flexDirection="column">
        <Box marginBottom={1}>
          <Spinner />
          <Text color={theme.primary} bold>
            {' '}
            Extracting formats and media info...
          </Text>
        </Box>

        <Box paddingX={2} paddingY={1} borderStyle="round" borderColor={theme.borderDim}>
          <Text color={theme.muted}>URL </Text>
          <Text color={theme.info}>{url}</Text>
        </Box>
      </Box>
    </Layout>
  );
}
