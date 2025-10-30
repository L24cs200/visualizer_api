// --- Session Controller: controllers/sessionController.js ---

const Session = require('../models/Session');

/**
 * @desc    Save a new reading session for the logged-in user.
 * @route   POST /api/session/save
 * @access  Private
 */
const saveSession = async (req, res) => {
  const { wpm, progress } = req.body;
  try {
    // The user's ID is available from the 'protect' middleware (req.user.id)
    const newSession = new Session({
      user: req.user.id,
      wpm,
      progress,
    });
    const savedSession = await newSession.save();
    res.status(201).json(savedSession);
  } catch (error) {
    console.error(`Save session error: ${error.message}`);
    res.status(500).json({ message: 'Server error while saving the session.' });
  }
};

/**
 * @desc    Get all reading sessions and stats for the logged-in user.
 * @route   GET /api/session/stats
 * @access  Private
 */
const getSessionStats = async (req, res) => {
  try {
    // Find all sessions associated with the logged-in user's ID
    // Sort them by date in descending order (most recent first)
    const sessions = await Session.find({ user: req.user.id }).sort({ date: -1 });

    res.status(200).json(sessions);
  } catch (error) {
    console.error(`Get stats error: ${error.message}`);
    res.status(500).json({ message: 'Server error while retrieving session stats.' });
  }
};

module.exports = { saveSession, getSessionStats };

