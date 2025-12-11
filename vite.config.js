import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/p7-ruang-ekspresi-suci-sulistyowati/', // Sesuai nama folder/repo Anda
  plugins: [react(), tailwindcss()],
})