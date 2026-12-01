import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

function staticRouteEntries() {
  let outDir

  return {
    name: 'static-route-entries',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const indexPath = resolve(outDir, 'index.html')
      const html = readFileSync(indexPath, 'utf8')
      const routeHtml = html.replace('<head>', '<head><base href="../">')

      if (routeHtml === html) {
        throw new Error('Could not add a base URL to static route entry points')
      }

      for (const route of ['about', 'services', 'menu', 'contact']) {
        const routeDir = resolve(outDir, route)
        mkdirSync(routeDir, { recursive: true })
        writeFileSync(resolve(routeDir, 'index.html'), routeHtml)
      }
    },
  }
}

// base './' lets the built page work from any folder (or by double-clicking index.html).
// Remove viteSingleFile() if you prefer a normal multi-file build.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile(), staticRouteEntries()],
})
