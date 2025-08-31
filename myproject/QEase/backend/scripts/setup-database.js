const fs = require('fs');
const path = require('path');
const { query } = require('../config/database');

async function setupDatabase() {
  try {
    console.log('Setting up QueueEase database...');
    
    // Read SQL file
    const sqlFilePath = path.join(__dirname, '../sql/create_tables.sql');
    const sql = fs.readFileSync(sqlFilePath, 'utf8');
    
    // Split SQL into individual statements
    const statements = sql.split(';').filter(statement => statement.trim());
    
    // Execute each statement
    for (const statement of statements) {
      if (statement.trim()) {
        await query(statement);
        console.log('✓ Executed SQL statement');
      }
    }
    
    console.log('Database setup completed successfully!');
    
    // Insert sample data
    await insertSampleData();
    
  } catch (error) {
    console.error('Error setting up database:', error);
  }
}

async function insertSampleData() {
  try {
    console.log('Inserting sample data...');
    
    // Insert sample clinic settings
    await query(`
      INSERT INTO clinic_settings (clinic_id, queue_paused, max_queue_length, avg_window) 
      VALUES (1, false, 50, 20)
      ON DUPLICATE KEY UPDATE clinic_id=clinic_id
    `);
    
    // Insert sample doctors
    await query(`
      INSERT INTO doctors (name, mobile, doctor_id, specialization, clinic_id) 
      VALUES 
      ('Dr. Smith', '1234567890', 'DOC001', 'General Physician', 1),
      ('Dr. Johnson', '0987654321', 'DOC002', 'Cardiologist', 1)
      ON DUPLICATE KEY UPDATE mobile=mobile
    `);
    
    console.log('✓ Sample data inserted successfully!');
    
  } catch (error) {
    console.error('Error inserting sample data:', error);
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = setupDatabase;
