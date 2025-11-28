# 1. เลือก Base Image เป็น Node.js เวอร์ชั่น 18 แบบเล็กพิเศษ (Alpine)
FROM node:18-alpine

# 2. เข้าไปทำงานในโฟลเดอร์ /app ของ Container
WORKDIR /app

# 3. ก๊อปปี้ไฟล์ใบสั่งของ (package.json) เข้าไปก่อน
COPY package*.json ./

# 4. สั่งติดตั้ง dependencies ตามใบสั่ง
RUN npm install

# 5. ก๊อปปี้โค้ดทั้งหมด (server.js และอื่นๆ) เข้าไป
COPY . .

# 6. บอกว่า Container นี้จะใช้ Port 3000
EXPOSE 3000

# 7. คำสั่งสุดท้ายเมื่อรัน Container ให้เริ่ม Server
CMD ["npm", "start"]