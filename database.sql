-- Database: luct_reporting
CREATE DATABASE IF NOT EXISTS luct_reporting;
USE luct_reporting;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('Lecturer','Student','PRL','PL') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  faculty_name VARCHAR(255),
  lecturer_name VARCHAR(255),
  week VARCHAR(50),
  content TEXT,
  status VARCHAR(50) DEFAULT 'Pending',
  prl_comment TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- IMPORTANT: passwords below are bcrypt hashes for 'password123' for convenience.
-- Replace/change as you wish.
INSERT INTO users (username, password, role) VALUES
('lecturer1', '$2b$10$u1D8q7f1mKzKq8k6oYq8s.1Z3Xkqv0qG0fWwQ/6qO5jF2k0oYwM9e', 'Lecturer'),
('student1', '$2b$10$u1D8q7f1mKzKq8k6oYq8s.1Z3Xkqv0qG0fWwQ/6qO5jF2k0oYwM9e', 'Student'),
('prl1', '$2b$10$u1D8q7f1mKzKq8k6oYq8s.1Z3Xkqv0qG0fWwQ/6qO5jF2k0oYwM9e', 'PRL'),
('pl1', '$2b$10$u1D8q7f1mKzKq8k6oYq8s.1Z3Xkqv0qG0fWwQ/6qO5jF2k0oYwM9e', 'PL');

-- Example report
INSERT INTO reports (faculty_name, lecturer_name, week, content, status, created_by) VALUES
('Faculty of Science','lecturer1','2025-W39','Report content example','Pending',1);
