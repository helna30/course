const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
  host: 'mysql',
  user: 'root',
  password: 'root',
  database: 'review_db'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL');
});

app.post('/reviews', (req, res) => {
  const { course_id, rating, review_text } = req.body;
  if (!course_id || !rating || !review_text) {
    return res.status(400).json({ error: 'Semua field wajib diisi' });
  }
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating harus antara 1 sampai 5' });
  }
  const sql = 'INSERT INTO reviews (course_id, rating, review_text) VALUES (?, ?, ?)';
  db.query(sql, [course_id, rating, review_text], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({ id: result.insertId, course_id, rating, review_text });
  });
});

app.get('/reviews/:course_id', (req, res) => {
  const courseId = req.params.course_id;
  const sql = 'SELECT * FROM reviews WHERE course_id = ?';
  db.query(sql, [courseId], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ⚠️ Gunakan port 3000 di dalam container, karena docker-compose sudah map ke host 3001
app.listen(3000, () => {
  console.log('Review Service running on port 3000');
});
