import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the build works from any path — GitHub Pages project
  // pages serve from /<repo-name>/, not the domain root.
  base: './',
  plugins: [react(), tailwindcss()],
})
