const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');
const timing = require('./middleware/timing');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Updated to common Vite port
  credentials: true
}));
app.use(timing);
app.use(express.json());
app.use(cookieParser());

// Routes
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Server is running'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

module.exports = app;
// minor change for PR