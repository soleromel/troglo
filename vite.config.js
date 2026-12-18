import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [tailwindcss(), react()],
  build: { copyPublicDir: !isSsrBuild },
}))
