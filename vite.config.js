import { defineConfig } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
    plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // lets you use @/ for src
    },
  },
})
