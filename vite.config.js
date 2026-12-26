import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Deployed to GitHub Pages at https://sustainecosystems.github.io/SustainEcoNew/
// so every asset URL needs that sub-path prefix.
const BASE = '/SustainEcoNew/'

export default defineConfig({
  base: BASE,
  plugins: [react(), tailwindcss()],
})
