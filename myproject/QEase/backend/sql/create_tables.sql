-- Patients table
CREATE TABLE IF NOT EXISTS patients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT,
  gender ENUM('male', 'female', 'other'),
  mobile VARCHAR(20) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  doctor_id VARCHAR(50) NOT NULL UNIQUE,
  specialization VARCHAR(100),
  clinic_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tokens table
CREATE TABLE IF NOT EXISTS tokens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  token_number INT NOT NULL,
  patient_id INT NOT NULL,
  doctor_id INT,
  clinic_id INT NOT NULL,
  status ENUM('waiting', 'serving', 'completed', 'cancelled') DEFAULT 'waiting',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  start_time TIMESTAMP NULL,
  end_time TIMESTAMP NULL,
  estimated_wait_minutes INT DEFAULT 0,
  FOREIGN KEY (patient_id) REFERENCES patients(id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

-- Consultation history table
CREATE TABLE IF NOT EXISTS consultation_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  token_id INT NOT NULL,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  duration_seconds INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (token_id) REFERENCES tokens(id),
  FOREIGN KEY (patient_id) REFERENCES patients(id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

-- Counters table for transactional token number generation
CREATE TABLE IF NOT EXISTS counters (
  id VARCHAR(100) PRIMARY KEY,
  seq INT NOT NULL
);

-- Clinic settings table
CREATE TABLE IF NOT EXISTS clinic_settings (
  clinic_id INT PRIMARY KEY,
  queue_paused BOOLEAN DEFAULT FALSE,
  max_queue_length INT DEFAULT 100,
  avg_window INT DEFAULT 20
);
