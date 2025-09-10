require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(bodyParser.json());


// read config from .env
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASS = process.env.DB_PASS || '';
const DB_NAME = process.env.DB_NAME || 'saas_landing';


let pool;
(async function initDb(){
pool = await mysql.createPool({
host: DB_HOST,
user: DB_USER,
password: DB_PASS,
database: DB_NAME,
waitForConnections: true,
connectionLimit: 10,
queueLimit: 0
});
console.log('MySQL pool created');
})();


// simple health
app.get('/api/health', (req, res) => res.json({ ok: true }));


// Submit lead
app.post('/api/leads', async (req, res) => {
try {
const { name, email, company, phone } = req.body;
// Basic server-side validation
if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) return res.status(400).json({ error: 'Invalid email' });


const sql = 'INSERT INTO leads (name, email, company, phone) VALUES (?, ?, ?, ?)';
const [result] = await pool.execute(sql, [name, email, company || null, phone || null]);
return res.json({ ok: true, id: result.insertId });
} catch (err) {
console.error(err);
return res.status(500).json({ error: 'Server error' });
}
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));