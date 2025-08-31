const express = require('express');
const { query } = require('../config/database');
const router = express.Router();

// Doctor login
router.post('/login', async (req, res) => {
  try {
    const { mobile, doctorId } = req.body;

    if (!mobile || !doctorId) {
      return res.status(400).json({ error: 'Mobile and doctor ID are required' });
    }

    // Find doctor by mobile and doctorId
    const doctor = await query(
      'SELECT id, name, mobile, doctor_id, specialization, clinic_id FROM doctors WHERE mobile = ? AND doctor_id = ?',
      [mobile, doctorId]
    );

    if (doctor.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    res.json({
      message: 'Login successful',
      doctor: doctor[0]
    });

  } catch (error) {
    console.error('Doctor login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get doctor dashboard data
router.get('/dashboard/:doctorId', async (req, res) => {
  try {
    const { doctorId } = req.params;

    // Get currently serving token
    const servingToken = await query(`
      SELECT t.*, p.name as patient_name 
      FROM tokens t 
      JOIN patients p ON t.patient_id = p.id 
      WHERE t.doctor_id = ? AND t.status = 'serving'
    `, [doctorId]);

    // Get waiting tokens
    const waitingTokens = await query(`
      SELECT t.*, p.name as patient_name 
      FROM tokens t 
      JOIN patients p ON t.patient_id = p.id 
      WHERE t.doctor_id = ? AND t.status = 'waiting'
      ORDER BY t.token_number ASC
    `, [doctorId]);

    // Get total registered patients today
    const totalRegistered = await query(`
      SELECT COUNT(*) as count 
      FROM tokens 
      WHERE doctor_id = ? AND DATE(created_at) = CURDATE()
    `, [doctorId]);

    // Get average consultation time (last 20 consultations)
    const avgConsultation = await query(`
      SELECT AVG(duration_seconds) as avg_duration 
      FROM consultation_history 
      WHERE doctor_id = ? 
      ORDER BY created_at DESC 
      LIMIT 20
    `, [doctorId]);

    res.json({
      currentlyServing: servingToken[0] || null,
      queue: waitingTokens,
      totalRegistered: totalRegistered[0].count,
      avgConsultationTime: avgConsultation[0].avg_duration || 600 // Default 10 minutes if no data
    });

  } catch (error) {
    console.error('Doctor dashboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
