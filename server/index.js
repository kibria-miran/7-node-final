require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

const app = express();

const allowedOrigins = [
  process.env.ALLOWED_ORIGIN,
  'http://localhost:3000',
  'http://localhost:5000'
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) callback(null, true);
    else callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

app.use('/api/chapters', require('./routes/chapters'));
app.use('/api/user', require('./routes/user'));
app.use('/api/progress', require('./routes/progress'));

const rateLimit = require('express-rate-limit');
app.use('/api/run', rateLimit({ windowMs: 60000, max: 30, message: 'Too many code runs, slow down.' }), require('./routes/run'));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`MERN Quest server → http://localhost:${PORT}`));
