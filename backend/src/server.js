const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.post('/signin', (req, res) => {
  res.send('Signin route');
});

app.post('/signup', (req, res) => {
  res.send('Signup route');
});

app.get('/', (req, res) => {
  res.send('Hello from BlogForge API 🚀');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
