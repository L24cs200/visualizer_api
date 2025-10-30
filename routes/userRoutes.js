// --- User Routes: routes/userRoutes.js ---

const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/userController');

// Map the POST request for '/api/user/register' to the registerUser controller
router.route('/register').post(registerUser);

// Map the POST request for '/api/user/login' to the loginUser controller
router.route('/login').post(loginUser);

module.exports = router;

