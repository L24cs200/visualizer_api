// --- Authentication Middleware: middleware/authMiddleware.js ---

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Protects routes by verifying a JWT token.
 * If the token is valid, it attaches the user's data to the request object.
 */
const protect = async (req, res, next) => {
  let token;

  // Check for the token in the 'Authorization' header, expecting "Bearer <token>"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract the token part from the header
      token = req.headers.authorization.split(' ')[1];

      // Verify the token using the secret from environment variables
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user associated with the token's ID and attach it to the request.
      // We exclude the password field for security.
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        // Handle case where user is not found (e.g., deleted after token was issued)
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      // If everything is successful, proceed to the next function in the chain
      next();
    } catch (error) {
      console.error('Token verification failed:', error.message);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  // If no token is found in the header at all
  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };

