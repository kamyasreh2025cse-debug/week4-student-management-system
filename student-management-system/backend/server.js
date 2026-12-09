import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/students', async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const [rows] = await pool.execute(
      `SELECT * FROM students
       WHERE name LIKE ? OR roll_no LIKE ?
       ORDER BY id DESC`,
      [`%${search}%`, `%${search}%`]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch students', error: error.message });
  }
});

app.post('/api/students', async (req, res) => {
  try {
    const { name, roll_no, department, email } = req.body;
    if (!name || !roll_no || !department || !email) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const [result] = await pool.execute(
      'INSERT INTO students (name, roll_no, department, email) VALUES (?, ?, ?, ?)',
      [name, roll_no, department, email]
    );
    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(400).json({ message: 'Unable to add student. Check duplicate roll number/email.', error: error.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const { name, roll_no, department, email } = req.body;
    if (!name || !roll_no || !department || !email) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const [result] = await pool.execute(
      'UPDATE students SET name = ?, roll_no = ?, department = ?, email = ? WHERE id = ?',
      [name, roll_no, department, email, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Student not found' });
    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (error) {
    res.status(400).json({ message: 'Unable to update student. Check duplicate roll number/email.', error: error.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to delete student', error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
