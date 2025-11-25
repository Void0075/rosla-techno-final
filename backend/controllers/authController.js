import User from '../models/User.js';
import { sendTokenResponse } from '../utils/jwt.js';

// ============= REGISTER USER =============
// Creates a new user account with validated credentials

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Additional password strength validation (not covered by schema)
    // Require at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must contain at least one uppercase letter'
      });
    }

    // Require at least one lowercase letter
    if (!/[a-z]/.test(password)) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must contain at least one lowercase letter'
      });
    }

    // Require at least one number
    if (!/[0-9]/.test(password)) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must contain at least one number'
      });
    }

    // Check if email is already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'User already exists with this email'
      });
    }

    // Create user in database (Mongoose will validate all schema rules)
    const user = await User.create({
      name,
      email,
      password // Will be hashed automatically by pre-save hook
    });

    // Generate JWT token and send response
    sendTokenResponse(user, 201, res);
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        status: 'error',
        message: messages[0]
      });
    }

    // Handle other server errors
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// ============= LOGIN USER =============
// Authenticates user with email and password

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate that both fields are provided
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide email and password'
      });
    }

    // Find user by email and include password field (normally excluded)
    const user = await User.findOne({ email }).select('+password');

    // Check if user exists
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    // Verify password using bcrypt comparison
    const isPasswordValid = await user.comparePassword(password);

    // Check if password is correct
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    // Generate JWT token and send response
    sendTokenResponse(user, 200, res);
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// ============= GET CURRENT USER =============
// Returns the authenticated user's profile information

export const getMe = async (req, res) => {
  try {
    // User ID is available from protect middleware (req.user)
    const user = await User.findById(req.user.id);

    res.status(200).json({
      status: 'success',
      data: { user }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

