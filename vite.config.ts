import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: [
        fileURLToPath(new URL('./index.html', import.meta.url)),
        fileURLToPath(new URL('./olivos/index.html', import.meta.url)),
        fileURLToPath(new URL('./catalogo/index.html', import.meta.url)),
        fileURLToPath(new URL('./portal/index.html', import.meta.url)),
      ],
    },
  },
})
