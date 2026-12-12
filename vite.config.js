import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` makes the site for GitHub Pages.
// `npm run build -- --mode single` makes one self-contained preview file (used for the Claude preview).
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  // Use '/' when the repository is named username.github.io.
  // Use '/repository-name/' when the site lives at username.github.io/repository-name.
  base: process.env.VITE_BASE || '/',
  build: { chunkSizeWarningLimit: 1200 },
}))
