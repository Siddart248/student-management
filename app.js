const express = require('express');
const cors = require('cors');
const studentRoutes = require('./routes/student.routes');
const authRoutes = require('./routes/auth.routes');
const logger = require('./middlewares/logger.middleware');
const errorHandler = require('./middlewares/error.middleware');
const notFound = require('./middlewares/notFound.middleware');

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Middleware
app.use(logger);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

// 404
app.use(notFound);

// Error handler
app.use(errorHandler);

module.exports = app;