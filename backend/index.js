const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection using .env
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

// Test DB connection
db.getConnection((err) => {
  if (err) console.error('DB connection failed:', err);
  else console.log('DB connected');
});

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  db.query('SELECT * FROM users WHERE username=?', [username], async (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) return res.status(401).json({ error: 'User not found' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Incorrect password' });

    res.json({
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      },
      token: 'dummy-token' // placeholder for JWT
    });
  });
});

// Submit report (Lecturer)
app.post('/api/reports', (req, res) => {
  const { faculty_name, class_name, week, date_of_lecture, course_name, course_code, lecturer_name,
          students_present, total_students, venue, scheduled_time, topic_taught, learning_outcomes,
          lecturer_recommendations, created_by, content } = req.body;

  const sql = `INSERT INTO reports 
    (faculty_name, class_name, week, date_of_lecture, course_name, course_code, lecturer_name,
     students_present, total_students, venue, scheduled_time, topic_taught, learning_outcomes,
     lecturer_recommendations, created_by, content)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;

  db.query(sql, [faculty_name, class_name, week, date_of_lecture, course_name, course_code, lecturer_name,
                 students_present, total_students, venue, scheduled_time, topic_taught, learning_outcomes,
                 lecturer_recommendations, created_by, content], (err, results) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json({ message: 'Report added', reportId: results.insertId });
  });
});

// Get all reports (PRL or PL)
app.get('/api/reports', (req, res) => {
  db.query('SELECT * FROM reports', (err, results) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(results);
  });
});

// Start backend
app.listen(process.env.PORT, () => console.log(`Backend running on port ${process.env.PORT}`));
