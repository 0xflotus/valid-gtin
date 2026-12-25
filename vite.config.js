import { defineConfig } from 'vite-plus';

export default defineConfig({
  test: {
    include: ['test/**/*.test.js'],
    exclude: ['node_modules/**', 'dist/**', 'coverage/**'],
    environment: 'node',
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.js'],
      exclude: ['test/**', 'dist/**', 'node_modules/**'],
      reporter: ['text', 'html', 'json-summary'],
      all: true,
    },
  },
  pack: {
    entry: ['src/index.js'],
    format: 'esm',
    minify: true,
    outDir: 'dist',
    outExtensions: () => ({ js: '.js' }),
  },
  lint: {
    ignorePatterns: ['coverage/**', 'dist/**'],
  },
  fmt: {
    semi: true,
    singleQuote: true,
    trailingComma: 'all',
    printWidth: 80,
    tabWidth: 2,
    endOfLine: 'lf',
  },
});
