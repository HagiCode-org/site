import { defineConfig } from 'vite-plus'

export default defineConfig({
  fmt: { semi: false, singleQuote: true, printWidth: 200, ignorePatterns: ['**/*.md', '**/*.json', '**/*.toml', '**/*.jsonc', '**/*.yaml', '**/*.yml', 'pnpm-lock.yaml'] },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true },
  },
})
