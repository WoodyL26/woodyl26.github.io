import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` makes the normal site in dist/ (what GitHub Pages serves).
// `npm run build:single` makes one self-contained HTML file in dist-single/ for previews.
export default defineConfig(({ mode }) => ({
  // Relative paths, so the site works at woodyl26.github.io or woodyl26.github.io/<repo>/
  base: './',
  plugins: [vue(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: mode === 'single' ? { outDir: 'dist-single' } : {},
}))
