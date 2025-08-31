const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const corsMiddleware = require('./middleware/cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*', // Allow all origins for development, adjust in production
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(corsMiddleware);
app.use(express.json());

// Simple test route
app.get('/', (req, res) => {
  res.send('QueueEase Backend is running');
});

// Import routes
const patientRoutes = require('./routes/patients');
const doctorRoutes = require('./routes/doctors');
const tokenRoutes = require('./routes/tokens');
const clinicRoutes = require('./routes/clinic');
const queueRoutes = require('./routes/queue');
const doctorActionsRoutes = require('./routes/doctorActions');

// Use routes
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/tokens', tokenRoutes);
app.use('/api/clinic', clinicRoutes);
app.use('/api/queue', queueRoutes);
app.use('/api/doctor', doctorActionsRoutes);

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('joinClinicRoom', (clinicId) => {
    socket.join(`clinic_${clinicId}`);
    console.log(`Socket ${socket.id} joined clinic_${clinicId}`);
  });

  socket.on('joinDoctorRoom', (doctorId) => {
    socket.join(`doctor_${doctorId}`);
    console.log(`Socket ${socket.id} joined doctor_${doctorId}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Export io for use in controllers/services
app.set('io', io);

// Start server
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`QueueEase backend server running on port ${PORT}`);
});
