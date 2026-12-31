import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite build --mode preview` is the client preview on GitHub Pages: relative paths, hidden from search engines.
const noindex = {
  name: 'noindex',
  transformIndexHtml: () => [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' as const }],
}

// `vite build --mode single` packs the whole site into one HTML file for easy previewing.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : []), ...(mode === 'preview' ? [noindex] : [])],
  base: mode === 'preview' ? './' : '/',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { outDir: mode === 'single' ? 'dist-single' : mode === 'preview' ? 'dist-preview' : 'dist' },
}))
