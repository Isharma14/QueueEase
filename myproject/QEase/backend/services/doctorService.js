const { query, getConnection } = require('../config/database');

// Doctor calls next patient
async function nextPatient(doctorId, clinicId, io) {
  const connection = await getConnection();
  try {
    await connection.beginTransaction();

    // Get currently serving token
    const currentServing = await query(`
      SELECT * FROM tokens 
      WHERE doctor_id = ? AND clinic_id = ? AND status = 'serving'
    `, [doctorId, clinicId]);

    // If there's a currently serving token, complete it
    if (currentServing.length > 0) {
      const currentToken = currentServing[0];
      const endTime = new Date();
      const startTime = new Date(currentToken.start_time);
      const durationSeconds = Math.round((endTime - startTime) / 1000);

      // Update token to completed
      await query(`
        UPDATE tokens 
        SET status = 'completed', end_time = NOW() 
        WHERE id = ?
      `, [currentToken.id]);

      // Add to consultation history
      await query(`
        INSERT INTO consultation_history (token_id, patient_id, doctor_id, duration_seconds)
        VALUES (?, ?, ?, ?)
      `, [currentToken.id, currentToken.patient_id, doctorId, durationSeconds]);
    }

    // Get next waiting token
    const nextToken = await query(`
      SELECT * FROM tokens 
      WHERE clinic_id = ? AND status = 'waiting' 
      ORDER BY token_number ASC 
      LIMIT 1
    `, [clinicId]);

    if (nextToken.length > 0) {
      // Update next token to serving
      await query(`
        UPDATE tokens 
        SET status = 'serving', start_time = NOW(), doctor_id = ?
        WHERE id = ?
      `, [doctorId, nextToken[0].id]);

      await connection.commit();

      // Emit socket events
      io.to(`clinic_${clinicId}`).emit('token:serving', {
        tokenId: nextToken[0].id,
        tokenNumber: nextToken[0].token_number,
        patientId: nextToken[0].patient_id,
        doctorId
      });

      // Notify patient that their token is about to be served (if they're next in line)
      const nextTokens = await query(`
        SELECT * FROM tokens 
        WHERE clinic_id = ? AND status = 'waiting' 
        ORDER BY token_number ASC 
        LIMIT 3
      `, [clinicId]);

      if (nextTokens.length > 1) {
        // Notify the next patient (after the current one)
        io.to(`patient_${nextTokens[1].patient_id}`).emit('token:aboutToServe', {
          tokenId: nextTokens[1].id,
          tokenNumber: nextTokens[1].token_number,
          estimatedWait: 0 // Immediate
        });
      }

      return {
        success: true,
        nextToken: nextToken[0]
      };
    } else {
      await connection.commit();
      return {
        success: true,
        nextToken: null,
        message: 'No more patients in queue'
      };
    }

  } catch (error) {
    await connection.rollback();
    console.error('Next patient error:', error);
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = {
  nextPatient
};
