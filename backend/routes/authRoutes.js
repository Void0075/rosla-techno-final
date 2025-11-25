import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  register,
  login,
  getMe,
} from '../controllers/authController.js';

const router = express.Router();

// ============= AUTHENTICATION ROUTES =============

// PUBLIC ROUTES - No authentication required

// POST /api/auth/register - Create new user account
router.post('/register', register);

// POST /api/auth/login - Authenticate user and get token
router.post('/login', login);

// PROTECTED ROUTES - Require valid JWT token

// GET /api/auth/me - Get authenticated user's profile
router.get('/me', protect, getMe);

export default router;