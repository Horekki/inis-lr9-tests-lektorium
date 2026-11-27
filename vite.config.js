import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Порт 5209 — по номеру лабы; /api уходит в Express из ЛР8
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5209,
    strictPort: true,
    proxy: { '/api': 'http://localhost:5208' },
  },
})
