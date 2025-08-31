const cors = require('cors');

// Simple CORS configuration
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests from any origin in development
    if (process.env.NODE_ENV === 'development') {
      callback(null, true);
    } else {
      // In production, specify allowed origins
      const allowedOrigins = [
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        // Add your production frontend URLs here
      ];
      
      if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};

module.exports = cors(corsOptions);
