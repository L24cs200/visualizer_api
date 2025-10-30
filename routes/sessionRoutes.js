// --- Session Routes: routes/sessionRoutes.js ---

const express = require('express');
const router = express.Router();
const { saveSession, getSessionStats } = require('../controllers/sessionController');
const { protect } = require('../middleware/authMiddleware'); // Import the protection middleware

// Define routes for saving and getting session data.
// The 'protect' middleware is applied here, so these routes require a valid JWT.
router.route('/save').post(protect, saveSession);
router.route('/stats').get(protect, getSessionStats);

module.exports = router;

