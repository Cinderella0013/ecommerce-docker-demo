import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    watch: {
      usePolling: true
    },
    // --- เพิ่มบรรทัดนี้ครับ ---
    allowedHosts: ['frontend', 'localhost'] 
    // หรือถ้าขี้เกียจใส่ชื่อ สามารถใช้ allowedHosts: true ก็ได้ (อนุญาตหมด)
  }
})