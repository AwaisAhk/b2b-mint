import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// Builds a version that opens by double-clicking index.html (no server needed).
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()], build: { outDir: 'open-me', emptyOutDir: true } })
