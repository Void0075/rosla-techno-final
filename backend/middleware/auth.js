import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// ============= PROTECT MIDDLEWARE =============
// Verifies JWT token and authenticates user for protected routes

export const protect = async (req, res, next) => {
  let token;

  // Extract JWT token from Authorization header
  // Expected format: "Bearer <token>"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Deny access if no token is provided
  if (!token) {
    return res.status(401).json({
      status: 'error',
      message: 'Not authorized to access this route. Please login.'
    });
  }

  try {
    // Verify token signature and decode payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Retrieve user from database using ID from token payload
    // Exclude password field from response
    req.user = await User.findById(decoded.id).select('-password');

    // Verify user still exists in database
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'User not found'
      });
    }

    // User is authenticated, attach user to request and continue
    next();
  } catch (error) {
    // Handle invalid or expired tokens
    return res.status(401).json({
      status: 'error',
      message: 'Not authorized to access this route. Invalid token.'
    });
  }
};

