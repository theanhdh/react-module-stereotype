/**
 * ESLint Configuration
 * 
 * Enforces module stereotype rules and React best practices
 */

module.exports = {
  root: true,
  env: {
    browser: true,
    es2020: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', 'build', 'node_modules'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  plugins: ['react-refresh', '@typescript-eslint'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // Enforce module stereotype naming conventions
    '@typescript-eslint/naming-convention': [
      'error',
      {
        // Pages must end with "Page"
        selector: { type: 'class', filenamePattern: '^.*Page\\.tsx$' },
        format: ['PascalCase'],
        suffix: ['Page'],
      },
      {
        // Layouts must end with "Layout"
        selector: { type: 'class', filenamePattern: '^.*Layout\\.tsx$' },
        format: ['PascalCase'],
        suffix: ['Layout'],
      },
      {
        // Features must end with "Feature"
        selector: { type: 'class', filenamePattern: '^.*Feature\\.tsx$' },
        format: ['PascalCase'],
        suffix: ['Feature'],
      },
      {
        // Components must be PascalCase
        selector: { type: 'class', filenamePattern: '^components/.*\\.tsx$' },
        format: ['PascalCase'],
      },
      {
        // Widgets must end with "Widget"
        selector: { type: 'class', filenamePattern: '^.*Widget\\.tsx$' },
        format: ['PascalCase'],
        suffix: ['Widget'],
      },
      {
        // Services must end with "Service"
        selector: { type: 'class', filenamePattern: '^.*Service\\.ts$' },
        format: ['PascalCase'],
        suffix: ['Service'],
      },
      {
        // Stores must end with "Store"
        selector: { type: 'variable', filenamePattern: '^.*Store\\.ts$' },
        format: ['PascalCase'],
        suffix: ['Store'],
      },
      {
        // Hooks must start with "use"
        selector: { type: 'function', filenamePattern: '^.*\\.ts$' },
        filter: { regex: '^use[A-Z]', match: true },
        format: ['camelCase'],
        prefix: ['use'],
      },
      {
        // API modules must end with "Api"
        selector: { type: 'variable', filenamePattern: '^.*Api\\.ts$' },
        format: ['PascalCase'],
        suffix: ['Api'],
      },
    ],
    // Enforce default exports for pages, layouts, features, components, widgets
    'import/no-default-export': 'off', // We allow default exports for these
    // Prevent direct imports of services/stores/api in pages
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['**/services/**', '**/stores/**', '**/api/**'],
            message: 'Pages should not directly import services, stores, or API. Use Features instead.',
            from: '**/pages/**',
          },
          {
            group: ['**/services/**', '**/stores/**', '**/api/**'],
            message: 'Components should not directly import services, stores, or API. Use Hooks instead.',
            from: '**/components/**',
          },
        ],
      },
    ],
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};

