CREATE DATABASE IF NOT EXISTS student_management_db;
USE student_management_db;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  roll_no VARCHAR(30) NOT NULL UNIQUE,
  department VARCHAR(80) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO students (name, roll_no, department, email) VALUES
('Arun Kumar', 'CSE001', 'CSE', 'arun@example.com'),
('Priya Sharma', 'CSE002', 'CSE', 'priya@example.com'),
('Rahul Das', 'ECE001', 'ECE', 'rahul@example.com');
