// index.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const loanRoutes = require('./routes/loans');
const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/users');
const applicationRoutes = require('./routes/applications');
const supportRoutes = require('./routes/support');

const app = express();
const PORT = process.env.PORT || 4000;

// CORS config: allow a configurable origin for dev and mobile clients.
// Set CORS_ORIGIN in .env to restrict in production. Default to '*' for local development.
const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

// === Routes ===
app.use('/api/auth', authRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/support', supportRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`CORS origin: ${corsOrigin}`);
});