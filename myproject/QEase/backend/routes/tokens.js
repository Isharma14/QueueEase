const express = require('express');
const { query, getConnection } = require('../config/database');
const router = express.Router();

// Generate token
router.post('/generate', async (req, res) => {
  const connection = await getConnection();
  try {
    const { patientId, clinicId, doctorId } = req.body;

    if (!patientId || !clinicId) {
      return res.status(400).json({ error: 'patientId and clinicId are required' });
    }

    await connection.beginTransaction();

    // Check if queue is paused
    const clinicSettings = await query(
      'SELECT queue_paused, max_queue_length FROM clinic_settings WHERE clinic_id = ?',
      [clinicId]
    );

    if (clinicSettings.length === 0) {
      await connection.rollback();
      return res.status(400).json({ error: 'Clinic settings not found' });
    }

    if (clinicSettings[0].queue_paused) {
      await connection.rollback();
      return res.status(403).json({ error: 'Queue is currently paused' });
    }

    // Check max queue length
    const maxQueueLength = clinicSettings[0].max_queue_length || 100;

    const activeTokensCount = await query(
      "SELECT COUNT(*) as count FROM tokens WHERE clinic_id = ? AND status IN ('waiting', 'serving')",
      [clinicId]
    );

    if (activeTokensCount[0].count >= maxQueueLength) {
      await connection.rollback();
      return res.status(403).json({ error: 'Max queue length reached' });
    }

    // Prevent multiple active tokens per patient
    const existingToken = await query(
      "SELECT * FROM tokens WHERE patient_id = ? AND status IN ('waiting', 'serving')",
      [patientId]
    );

    if (existingToken.length > 0) {
      await connection.rollback();
      return res.status(400).json({ error: 'Patient already has an active token' });
    }

    // Generate counter id for today and clinic
    const dateStr = new Date().toISOString().slice(0,10).replace(/-/g, '');
    const counterId = `token_${clinicId}_${dateStr}`;

    // Get or create counter
    let counter = await query(
      'SELECT seq FROM counters WHERE id = ? FOR UPDATE',
      [counterId]
    );

    let seq = 1;
    if (counter.length === 0) {
      await query(
        'INSERT INTO counters (id, seq) VALUES (?, ?)',
        [counterId, seq]
      );
    } else {
      seq = counter[0].seq + 1;
      await query(
        'UPDATE counters SET seq = ? WHERE id = ?',
        [seq, counterId]
      );
    }

    // Insert token
    const tokenResult = await query(
      `INSERT INTO tokens (token_number, patient_id, doctor_id, clinic_id, status, created_at)
       VALUES (?, ?, ?, ?, 'waiting', NOW())`,
      [seq, patientId, doctorId || null, clinicId]
    );

    await connection.commit();

    // Emit socket event for token created
    const io = req.app.get('io');
    io.to(`clinic_${clinicId}`).emit('token:created', {
      tokenId: tokenResult.insertId,
      tokenNumber: seq,
      patientId,
      doctorId,
      clinicId,
      status: 'waiting'
    });

    res.json({
      message: 'Token generated successfully',
      tokenId: tokenResult.insertId,
      tokenNumber: seq
    });

  } catch (error) {
    await connection.rollback();
    console.error('Token generation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    connection.release();
  }
});

// Cancel token
router.post('/cancel', async (req, res) => {
  try {
    const { tokenId } = req.body;

    if (!tokenId) {
      return res.status(400).json({ error: 'tokenId is required' });
    }

    // Update token status to cancelled
    const result = await query(
      "UPDATE tokens SET status = 'cancelled' WHERE id = ? AND status IN ('waiting', 'serving')",
      [tokenId]
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ error: 'Token not found or cannot be cancelled' });
    }

    // Emit socket event for token cancelled
    const io = req.app.get('io');
    io.emit('token:cancelled', { tokenId });

    res.json({ message: 'Token cancelled successfully' });

  } catch (error) {
    console.error('Token cancellation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
