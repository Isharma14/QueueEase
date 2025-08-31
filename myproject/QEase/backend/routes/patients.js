const express = require('express');
const { query } = require('../config/database');
const router = express.Router();

// Patient registration
router.post('/register', async (req, res) => {
  try {
    const { name, age, mobile, gender } = req.body;

    // Simple validation
    if (!name || !mobile) {
      return res.status(400).json({ error: 'Name and mobile are required' });
    }

    // Check if mobile already exists
    const existingPatient = await query(
      'SELECT id FROM patients WHERE mobile = ?',
      [mobile]
    );

    if (existingPatient.length > 0) {
      return res.status(400).json({ error: 'Mobile number already registered' });
    }

    // Insert new patient
    const result = await query(
      'INSERT INTO patients (name, age, mobile, gender) VALUES (?, ?, ?, ?)',
      [name, age || null, mobile, gender || null]
    );

    res.json({
      message: 'Patient registered successfully',
      patientId: result.insertId
    });

  } catch (error) {
    console.error('Patient registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Patient login
router.post('/login', async (req, res) => {
  try {
    const { name, mobile } = req.body;

    if (!name || !mobile) {
      return res.status(400).json({ error: 'Name and mobile are required' });
    }

    // Find patient by mobile and name
    const patient = await query(
      'SELECT id, name, age, gender, mobile FROM patients WHERE mobile = ? AND name = ?',
      [mobile, name]
    );

    if (patient.length === 0) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.json({
      message: 'Login successful',
      patient: patient[0]
    });

  } catch (error) {
    console.error('Patient login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
