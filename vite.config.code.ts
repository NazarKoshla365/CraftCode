
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: {
      entry: 'src/code.ts',
      name: 'code',
      formats: ['iife'],
      fileName: () => 'code.js',
    },
  },
})