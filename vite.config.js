import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace 'paradise-nursery' with your repository name when deploying to GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/paradise-nursery/',
})
