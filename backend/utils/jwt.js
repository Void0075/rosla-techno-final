import jwt from 'jsonwebtoken';

// ============= GENERATE JWT TOKEN =============
// Creates a signed JWT token with user ID

export const generateToken = (userId) => {
  return jwt.sign(
    { id: userId }, // Payload: user ID
    process.env.JWT_SECRET, // Secret key for signing
    { expiresIn: process.env.JWT_EXPIRE || '7d' } // Token expires in 7 days by default
  );
};

// ============= SEND TOKEN RESPONSE =============
// Generates token and sends standardized response with user data

export const sendTokenResponse = (user, statusCode, res) => {
  // Create JWT token for the user
  const token = generateToken(user._id);

  // Send response with token and user info
  res.status(statusCode).json({
    status: 'success',
    token, // JWT token for authentication
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      }
    }
  });
};