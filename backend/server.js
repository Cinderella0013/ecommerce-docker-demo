const express = require('express');
const { Pool } = require('pg');
const cors = require('cors'); // เรียกใช้ cors

const app = express();
const port = 3000;

// อนุญาตให้ Frontend (ทุกเว็บ) เข้าถึง API นี้ได้
app.use(cors());
// ให้ Server อ่านข้อมูลแบบ JSON ได้ (เวลา Frontend ส่งของมาขาย)
app.use(express.json());

// ตั้งค่าการเชื่อมต่อ Database โดยดึงค่าจาก Environment Variables
// (ซึ่งเราจะตั้งค่าพวกนี้ใน docker-compose.yml)
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: 5432,
});

// สร้างตารางเมื่อเริ่มระบบ
const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        description TEXT,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Table 'products' is ready.");
  } catch (err) {
    console.error(err);
  }
};
initDb();

// Route: หน้าแรก
app.get('/', (req, res) => res.send('Backend API ready'));

// Route: ดึงสินค้าทั้งหมด
app.get('/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route: เพิ่มสินค้า
app.post('/products', async (req, res) => {
  const { name, price, description, image_url } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO products (name, price, description, image_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, price, description, image_url]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});