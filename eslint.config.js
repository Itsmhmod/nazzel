// @ts-check
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // --- Global ignores ---
  {
    ignores: [
      'dist/**',
      'release/**',
      'electron/**',
      'node_modules/**',
      'coverage/**',
      'eslint.config.js',
      'vitest.config.ts',
    ],
  },

  // --- Base TypeScript rules for source and tests ---
  {
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    plugins: {
      '@typescript-eslint': tseslint.plugin,
    },
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.test.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // --- TypeScript strict rules ---
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'off',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',

      // --- Security rules ---
      'no-eval': 'error',
      'no-new-func': 'error',

      // --- Code quality ---
      'no-console': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
    },
  },

  // --- Strict Clean Architecture layer boundaries for src/ ---
  {
    files: ['src/domain/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@nazzel/application/**',
                '@nazzel/infrastructure/**',
                '@nazzel/desktop/**',
                '@nazzel/config/**',
              ],
              message: 'Domain layer must not depend on other layers.',
            },
            {
              group: [
                '../application/**',
                '../infrastructure/**',
                '../desktop/**',
                '../config/**',
                '../../**',
              ],
              message: 'Domain layer must not depend on other layers (relative).',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/application/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@nazzel/infrastructure/**', '@nazzel/desktop/**'],
              message: 'Application layer must not depend on Infrastructure or Desktop.',
            },
            {
              group: ['../infrastructure/**', '../desktop/**'],
              message: 'Application layer must not depend on Infrastructure or Desktop.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/shared/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@nazzel/application/**',
                '@nazzel/infrastructure/**',
                '@nazzel/desktop/**',
                '@nazzel/config/**',
              ],
              message: 'Shared layer must only depend on domain.',
            },
            {
              group: [
                '../application/**',
                '../infrastructure/**',
                '../desktop/**',
                '../config/**',
                '../../**',
              ],
              message: 'Shared layer must only depend on domain (relative).',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/config/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@nazzel/application/**', '@nazzel/infrastructure/**', '@nazzel/desktop/**'],
              message: 'Config layer must not depend on application/infrastructure/desktop.',
            },
            {
              group: ['../application/**', '../infrastructure/**', '../desktop/**'],
              message: 'Config layer must not depend on application/infrastructure/desktop.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/infrastructure/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@nazzel/desktop/**'],
              message: 'Infrastructure layer must not depend on Desktop.',
            },
            {
              group: ['../desktop/**'],
              message: 'Infrastructure layer must not depend on Desktop.',
            },
          ],
        },
      ],
    },
  },

  // --- Relaxed rules for test files ---
  {
    files: ['tests/**/*.ts'],
    rules: {
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      'no-console': 'off',
    },
  },
);
