const express = require('express');
const { query } = require('../config/database');
const router = express.Router();

// Toggle queue pause
router.post('/pause', async (req, res) => {
  try {
    const { clinicId, doctorId, pause } = req.body;

    if (typeof pause !== 'boolean' || !clinicId || !doctorId) {
      return res.status(400).json({ error: 'clinicId, doctorId and pause(boolean) are required' });
    }

    // Update clinic_settings queue_paused flag
    const result = await query(
      'UPDATE clinic_settings SET queue_paused = ? WHERE clinic_id = ?',
      [pause, clinicId]
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ error: 'Clinic not found or update failed' });
    }

    // Emit socket event for queue pause status change
    const io = req.app.get('io');
    io.to(`clinic_${clinicId}`).emit('queue:pause', { clinicId, paused: pause });

    res.json({ message: `Queue ${pause ? 'paused' : 'resumed'} successfully` });

  } catch (error) {
    console.error('Clinic pause error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
