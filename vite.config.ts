/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import { dirname, resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import yaml from '@rollup/plugin-yaml'
import type { UserConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

// Sass include paths so legacy `@import 'foundation'` / `@import 'motion-ui'`
// resolve against the npm packages (replacing the old Bower paths).
const sassIncludePaths = [
  resolve(root, 'node_modules/foundation-sites/scss'),
  resolve(root, 'node_modules/motion-ui/src'),
]

const config: UserConfig = {
  plugins: [vue(), yaml()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Foundation 6.x + Bourbon predate the Sass module system. The modern
        // compiler still honours their `@import` / division syntax; loadPaths
        // lets `@import 'foundation'` / `@import 'motion-ui'` resolve from npm.
        api: 'modern-compiler',
        loadPaths: sassIncludePaths,
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'slash-div'],
      },
    },
  },
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  // Vitest configuration
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['tests/unit/**/*.spec.ts'],
    setupFiles: ['tests/unit/setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/components/**', 'src/composables/**'],
      reporter: ['text', 'html'],
    },
  },
}

export default config
