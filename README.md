# lao-lotto-analyzer

เว็บแอปตัวอย่าง "หวยลาวทองคำ By อ.เบิ้ม" (โปรเจกต์ตัวอย่าง)
- Backend: Node.js + Express (server/server.js)
- Frontend: Single static HTML + React (served by Express static files)
- โลโก้ SVG อยู่ที่ /assets/

## การรันบนเครื่อง (ง่าย)
1. ติดตั้ง Node.js 16+
2. แตกไฟล์โปรเจกต์ แล้วในโฟลเดอร์โปรเจกต์ รัน:
   ```bash
   npm install
   npm start
   ```
3. เปิดเบราว์เซอร์ที่ http://localhost:3000

## การ Deploy ขึ้น Vercel
1. สร้าง GitHub repo และ push โค้ดนี้ขึ้นไป (หรือดาวน์โหลด ZIP แล้วอัปโหลด)
2. ไปที่ https://vercel.com/import และเลือกโค้ดจาก GitHub ของคุณ
3. ตั้งค่า Build Command: `npm install && npm run build` (ถ้ามี) หรือปล่อยให้ Vercel detect
4. ENV: ไม่มีตัวแปรจำเป็นสำหรับเวอร์ชันตัวอย่างนี้
5. คลิก Deploy — เว็บจะออนไลน์บนโดเมน `*.vercel.app`

---
หมายเหตุ: โค้ดนี้เป็นตัวอย่างเบื้องต้นเพื่อให้ระบบทำงานได้จริงและเป็นจุดเริ่มต้นสำหรับฟีเจอร์เพิ่มเติม เช่น scraping จากเว็บไซต์จริง, การเก็บประวัติในฐานข้อมูล และการเพิ่มโมดูลคาดการณ์ขั้นสูง
