// @ts-check
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';

export default tseslint.config(
  // --- Global ignores ---
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**', 'eslint.config.js', 'vitest.config.ts'],
  },

  // --- Base TypeScript rules for source and tests ---
  {
    files: ['src/**/*.{ts,tsx}', 'tests/**/*.{ts,tsx}'],
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
    },
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.test.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      react: { version: '18' },
    },
    rules: {
      // --- TypeScript strict rules ---
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'off',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',

      // --- React rules ---
      'react/react-in-jsx-scope': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // --- Security rules ---
      'no-eval': 'error',
      'no-new-func': 'error',

      // --- Code quality ---
      'no-console': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      'eqeqeq': ['error', 'always'],
      'curly': ['error', 'all'],
    },
  },

  // --- Additional strict rules for src/ only (not tests) ---
  {
    files: ['src/domain/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          group: ['@nazzel/application/**', '@nazzel/infrastructure/**', '@nazzel/cli/**', '@nazzel/tui/**', '@nazzel/config/**'],
          message: 'Domain layer must not depend on other layers.'
        },
        {
          group: ['../application/**', '../infrastructure/**', '../cli/**', '../tui/**', '../config/**', '../../**'],
          message: 'Domain layer must not depend on other layers (relative).'
        }]
      }]
    }
  },
  {
    files: ['src/application/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          group: ['@nazzel/infrastructure/**', '@nazzel/cli/**', '@nazzel/tui/**'],
          message: 'Application layer must not depend on Infrastructure/CLI/TUI.'
        },
        {
          group: ['../infrastructure/**', '../cli/**', '../tui/**'],
          message: 'Application layer must not depend on Infrastructure/CLI/TUI.'
        }]
      }]
    }
  },
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          group: ['@nazzel/application/**', '@nazzel/infrastructure/**', '@nazzel/cli/**', '@nazzel/tui/**', '@nazzel/config/**'],
          message: 'Shared layer must only depend on domain.'
        },
        {
          group: ['../application/**', '../infrastructure/**', '../cli/**', '../tui/**', '../config/**', '../../**'],
          message: 'Shared layer must only depend on domain (relative).'
        }]
      }]
    }
  },
  {
    files: ['src/config/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          group: ['@nazzel/application/**', '@nazzel/infrastructure/**', '@nazzel/cli/**', '@nazzel/tui/**'],
          message: 'Config layer must not depend on application/infrastructure.'
        },
        {
          group: ['../application/**', '../infrastructure/**', '../cli/**', '../tui/**'],
          message: 'Config layer must not depend on application/infrastructure.'
        }]
      }]
    }
  },
  {
    files: ['src/infrastructure/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          group: ['@nazzel/cli/**', '@nazzel/tui/**'],
          message: 'Infrastructure layer must not depend on CLI/TUI.'
        },
        {
          group: ['../cli/**', '../tui/**'],
          message: 'Infrastructure layer must not depend on CLI/TUI.'
        }]
      }]
    }
  },

  // --- Relaxed rules for test files ---
  {
    files: ['tests/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      'no-console': 'off',
    },
  },
);
