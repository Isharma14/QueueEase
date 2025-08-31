# QueueEase Backend

A simple Node.js + Express + MySQL + Socket.IO backend for hospital queue management system.

## Features

- Patient registration and login with mobile + name
- Doctor login with mobile + doctorId
- Token generation with transactional counters
- Real-time notifications via Socket.IO
- Doctor dashboard with queue management
- Clinic queue pause functionality
- Simple and easy-to-understand code

## Setup Instructions

### 1. Install Dependencies

```bash
cd QEase/backend
npm install
```

### 2. Database Setup

Create a MySQL database named `qease_db` and update the `.env` file with your database credentials.

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` with your database details:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=qease_db
DB_PORT=3306
PORT=3001
NODE_ENV=development
```

### 3. Create Database Tables

Run the setup script to create tables and insert sample data:
```bash
npm run setup-db
```

### 4. Start the Server

```bash
npm run dev  # Development mode with nodemon
# or
npm start    # Production mode
```

## API Endpoints

### Patients
- `POST /api/patients/register` - Register new patient
- `POST /api/patients/login` - Patient login

### Doctors
- `POST /api/doctors/login` - Doctor login
- `GET /api/doctors/dashboard/:doctorId` - Doctor dashboard

### Tokens
- `POST /api/tokens/generate` - Generate new token
- `POST /api/tokens/cancel` - Cancel token

### Queue
- `GET /api/queue/:clinicId` - Get clinic queue

### Clinic
- `POST /api/clinic/pause` - Pause/resume queue

### Doctor Actions
- `POST /api/doctor/next` - Call next patient

## Socket.IO Events

### Client Events
- `joinClinicRoom(clinicId)` - Join clinic room for real-time updates
- `joinDoctorRoom(doctorId)` - Join doctor room

### Server Events
- `token:created` - New token created
- `token:cancelled` - Token cancelled
- `token:serving` - Token being served
- `token:aboutToServe` - Token about to be served
- `queue:pause` - Queue pause status changed

## Sample Usage

### Patient Registration
```bash
curl -X POST http://localhost:3001/api/patients/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","age":30,"mobile":"1234567890","gender":"male"}'
```

### Generate Token
```bash
curl -X POST http://localhost:3001/api/tokens/generate \
  -H "Content-Type: application/json" \
  -d '{"patientId":1,"clinicId":1,"doctorId":1}'
```

### Doctor Login
```bash
curl -X POST http://localhost:3001/api/doctors/login \
  -H "Content-Type: application/json" \
  -d '{"mobile":"1234567890","doctorId":"DOC001"}'
```

## Database Schema

- `patients` - Patient information
- `doctors` - Doctor information
- `tokens` - Token queue management
- `consultation_history` - Consultation records
- `counters` - Transactional token counters
- `clinic_settings` - Clinic configuration

## Socket Client Example

```javascript
const socket = io('http://localhost:3001');

// Join clinic room
socket.emit('joinClinicRoom', 1);

// Listen for events
socket.on('token:created', (data) => {
  console.log('New token created:', data);
});

socket.on('token:serving', (data) => {
  console.log('Token being served:', data);
});
```

## Notes

- Uses plain mysql2 package for simple SQL queries
- No complex ORM or middleware
- Simple authentication with mobile verification
- Real-time updates via Socket.IO
- Transactional token generation to prevent race conditions
- Easy to understand and modify code
