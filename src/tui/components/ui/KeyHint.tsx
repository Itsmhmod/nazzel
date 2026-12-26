import React from 'react';
import { Box, Text } from 'ink';
import { theme } from '../../theme.js';

export interface KeyHintProps {
  keys: Array<{ key: string; label: string }>;
}

export function KeyHint({ keys }: KeyHintProps) {
  return (
    <Box flexWrap="wrap">
      {keys.map((k, idx) => (
        <Box key={idx} marginRight={2}>
          <Text color={theme.primary} bold>
            {k.key}
          </Text>
          <Text color={theme.muted}> {k.label}</Text>
        </Box>
      ))}
    </Box>
  );
}
