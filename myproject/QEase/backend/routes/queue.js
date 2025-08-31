const express = require('express');
const { query } = require('../config/database');
const router = express.Router();

// Get queue for a clinic (for doctors - full list)
router.get('/doctor/:clinicId', async (req, res) => {
  try {
    const { clinicId } = req.params;

    // Get all active tokens for the clinic
    const tokens = await query(`
      SELECT t.*, p.name as patient_name, p.age, p.gender
      FROM tokens t
      JOIN patients p ON t.patient_id = p.id
      WHERE t.clinic_id = ? AND t.status IN ('waiting', 'serving')
      ORDER BY 
        CASE WHEN t.status = 'serving' THEN 0 ELSE 1 END,
        t.token_number ASC
    `, [clinicId]);

    // Get clinic settings
    const clinicSettings = await query(
      'SELECT queue_paused, max_queue_length FROM clinic_settings WHERE clinic_id = ?',
      [clinicId]
    );

    // Calculate estimated wait times
    const avgConsultationTime = await query(`
      SELECT AVG(duration_seconds) as avg_duration 
      FROM consultation_history 
      WHERE clinic_id = ? 
      ORDER BY created_at DESC 
      LIMIT 20
    `, [clinicId]);

    const avgDuration = avgConsultationTime[0].avg_duration || 600; // Default 10 minutes

    // Add EWT to each token
    const tokensWithEWT = tokens.map((token, index) => {
      const peopleAhead = tokens
        .slice(0, index)
        .filter(t => t.status === 'waiting').length;
      
      return {
        ...token,
        estimated_wait_minutes: Math.round((peopleAhead * avgDuration) / 60)
      };
    });

    res.json({
      clinicId: parseInt(clinicId),
      queue: tokensWithEWT,
      settings: clinicSettings[0] || { queue_paused: false, max_queue_length: 100 },
      avgConsultationTime: avgDuration
    });

  } catch (error) {
    console.error('Doctor queue fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get patient's own token status (limited info for patients)
router.get('/patient/:patientId', async (req, res) => {
  try {
    const { patientId } = req.params;

    // Get patient's active token
    const patientToken = await query(`
      SELECT t.*, p.name as patient_name
      FROM tokens t
      JOIN patients p ON t.patient_id = p.id
      WHERE t.patient_id = ? AND t.status IN ('waiting', 'serving')
      ORDER BY t.created_at DESC
      LIMIT 1
    `, [patientId]);

    if (patientToken.length === 0) {
      return res.status(404).json({ error: 'No active token found' });
    }

    const token = patientToken[0];

    // Get position in queue
    const queuePosition = await query(`
      SELECT COUNT(*) as position
      FROM tokens 
      WHERE clinic_id = ? AND status = 'waiting' AND token_number < ?
    `, [token.clinic_id, token.token_number]);

    // Get currently serving token
    const servingToken = await query(`
      SELECT token_number 
      FROM tokens 
      WHERE clinic_id = ? AND status = 'serving'
      LIMIT 1
    `, [token.clinic_id]);

    // Calculate estimated wait time
    const avgConsultationTime = await query(`
      SELECT AVG(duration_seconds) as avg_duration 
      FROM consultation_history 
      WHERE clinic_id = ? 
      ORDER BY created_at DESC 
      LIMIT 20
    `, [token.clinic_id]);

    const avgDuration = avgConsultationTime[0].avg_duration || 600;
    const peopleAhead = queuePosition[0].position;
    const estimatedWaitMinutes = Math.round((peopleAhead * avgDuration) / 60);

    res.json({
      token: {
        token_number: token.token_number,
        status: token.status,
        created_at: token.created_at,
        estimated_wait_minutes: estimatedWaitMinutes,
        position_in_queue: peopleAhead + 1,
        currently_serving: servingToken[0] ? servingToken[0].token_number : null
      }
    });

  } catch (error) {
    console.error('Patient queue fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
