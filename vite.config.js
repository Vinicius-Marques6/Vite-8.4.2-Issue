import { defineConfig } from 'vite'

export default defineConfig({
  // readable output that runs in Node, so repro.mjs can execute it
  build: { minify: false, modulePreload: { polyfill: false } },
})
