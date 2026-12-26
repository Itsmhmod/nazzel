import React from 'react';
import { Box, Text } from 'ink';
import { theme } from '../../theme.js';
import { useTerminalSize } from '../../hooks/useTerminalSize.js';
import { NAZZEL_VERSION } from '@nazzel/shared/version.js';

export type WorkflowStep = 'url' | 'format' | 'download' | 'done';

export interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  hideBorder?: boolean;
  activeStep?: WorkflowStep;
}

export function Layout({
  children,
  title = 'NAZZEL',
  subtitle = 'Media Downloader',
  footer,
  hideBorder = false,
}: LayoutProps) {
  const { columns } = useTerminalSize();
  // Cap divider safely below terminal width so it NEVER wraps in PowerShell/conhost
  const contentWidth = Math.max(30, Math.min(76, columns - 6));
  const divider = '─'.repeat(contentWidth);

  return (
    <Box flexDirection="column" paddingX={hideBorder ? 0 : 2} paddingY={hideBorder ? 0 : 1}>
      {/* Clean Single-Line Header */}
      <Box>
        <Text color={theme.primary} bold>
          {title}
        </Text>
        <Text color={theme.accent}> v{NAZZEL_VERSION}</Text>
        {subtitle && <Text color={theme.muted}> - {subtitle}</Text>}
      </Box>

      {!hideBorder && (
        <Box marginBottom={1}>
          <Text color={theme.borderDim}>{divider}</Text>
        </Box>
      )}

      {/* Main Content (compact natural height — never forces full-screen scrollback glitches) */}
      <Box flexDirection="column">{children}</Box>

      {/* Clean Footer */}
      {footer && (
        <Box flexDirection="column" marginTop={1}>
          {!hideBorder && <Text color={theme.borderDim}>{divider}</Text>}
          <Box marginTop={0}>{footer}</Box>
        </Box>
      )}
    </Box>
  );
}
