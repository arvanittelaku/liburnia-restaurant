import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base matches the GitHub Pages path: https://<user>.github.io/liburnia-restaurant/
export default defineConfig({
  base: '/liburnia-restaurant/',
  plugins: [react(), tailwindcss()],
})
