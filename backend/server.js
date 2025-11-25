import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import carbonRoutes from './routes/carbonRoutes.js';

// Load environment variables from .env file
dotenv.config();

// Establish connection to MongoDB database
connectDB();

// Initialize Express application
const app = express();

// ============= MIDDLEWARE =============

// Enable Cross-Origin Resource Sharing for frontend
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// ============= API ROUTES =============

// Authentication routes (register, login, get user)
app.use('/api/auth', authRoutes);

// Carbon footprint calculation routes (create, read, delete)
app.use('/api/carbon', carbonRoutes);

// Health check endpoint to verify API is running
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Rosla Techno API is running',
    timestamp: new Date().toISOString()
  });
});

// ============= ERROR HANDLERS =============

// Handle 404 - Route not found
app.use((req, res) => {
  res.status(404).json({ 
    status: 'error', 
    message: 'Route not found' 
  });
});

// Global error handler for all unhandled errors
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal server error'
  });
});

// ============= START SERVER =============

// Start server and listen on specified port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
});