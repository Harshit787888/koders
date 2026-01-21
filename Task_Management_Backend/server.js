import express from 'express';
import cors from 'cors';
import connectDB from './src/db/config.js';
import taskRoutes from './src/routes/taskRoute.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Setup
connectDB();

// API Routes
app.use('/api/task', taskRoutes);

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});