const express = require('express');
const { nextPatient } = require('../services/doctorService');
const router = express.Router();

// Doctor calls next patient
router.post('/next', async (req, res) => {
  try {
    const { doctorId, clinicId } = req.body;

    if (!doctorId || !clinicId) {
      return res.status(400).json({ error: 'doctorId and clinicId are required' });
    }

    const io = req.app.get('io');
    const result = await nextPatient(doctorId, clinicId, io);

    res.json(result);

  } catch (error) {
    console.error('Next patient error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
