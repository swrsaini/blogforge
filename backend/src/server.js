import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import { isAuthenticated } from "./middleware/authMiddleware.js";


// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', authRouter);

app.get('/users',isAuthenticated,(req,res)=>{
  res.send('users')
})





app.get('/', (req, res) => {
  res.send('Hello from BlogForge API 🚀');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
