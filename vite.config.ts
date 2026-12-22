import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  devtools: false,  // DevTools সম্পূর্ণ বন্ধ করুন
  plugins: [react()],
})