

require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');

// Initialize express app first
const app = express();
const PORT = process.env.PORT || 4000;


app.use(cors());


// // Initialize express app first
// const app = express();
// const PORT = process.env.PORT || 4000;

// Middleware
const ALLOWED = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use(helmet());
app.use(express.json({ limit: '10kb' }));
app.use(morgan('dev'));
app.use(cors({
  origin: function(origin, callback) {
    // allow requests with no origin (curl, mobile)
    if (!origin) return callback(null, true);
    if (ALLOWED.length === 0 || ALLOWED.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error('Not allowed by CORS'));
  }
}));

// Routes
const apiRouter = require('./src/routes/api');
const destinationsRoutes = require('./src/routes/destinations');

app.use('/api', apiRouter);
app.use('/api/destinations', destinationsRoutes); // Backend API for destinations

const hotelsRoutes = require('./src/routes/hotels');
app.use('/api/hotels', hotelsRoutes);

const eventsRoutes = require('./src/routes/events');
app.use('/api/events', eventsRoutes); 


// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
