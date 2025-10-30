// --- User Controller: controllers/userController.js ---

const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Helper function to sign a JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // The token will be valid for 30 days
  });
};

/**
 * @desc    Register a new user
 * @route   POST /api/user/register
 * @access  Public
 */
const registerUser = async (req, res) => {
  const { username, password } = req.body;
  try {
    // Check if the user already exists
    const userExists = await User.findOne({ username: username.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: 'A user with this username already exists.' });
    }
    // Create the new user (password will be hashed by the model's pre-save hook)
    const user = await User.create({ username, password });
    // Respond with user info and a new token
    res.status(201).json({
      _id: user._id,
      username: user.username,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(`Registration error: ${error.message}`);
    res.status(500).json({ message: 'Server error during user registration.', error: error.message });
  }
};

/**
 * @desc    Authenticate (log in) a user
 * @route   POST /api/user/login
 * @access  Public
 */
const loginUser = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username: username.toLowerCase() });
    // Check if user exists and if the provided password matches the stored hash
    if (user && (await user.matchPassword(password))) {
      res.status(200).json({
        _id: user._id,
        username: user.username,
        token: generateToken(user._id),
      });
    } else {
      // Use a general message for security to not reveal which field was wrong
      res.status(401).json({ message: 'Invalid username or password.' });
    }
  } catch (error) {
    console.error(`Login error: ${error.message}`);
    res.status(500).json({ message: 'Server error during login.' });
  }
};

module.exports = { registerUser, loginUser };

