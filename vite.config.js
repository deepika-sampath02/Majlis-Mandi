import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// base './' lets the built page work from any folder (or by double-clicking index.html).
// Remove viteSingleFile() if you prefer a normal multi-file build.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
