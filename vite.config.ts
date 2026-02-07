import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: This makes paths relative (e.g. "./assets/...") instead of absolute ("/assets/...")
  // preventing 404 errors on GitHub Pages subdirectories
  base: './',
  define: {
    // Polyfill process.env to prevent "process is not defined" error in browser
    'process.env': {}
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
  }
})