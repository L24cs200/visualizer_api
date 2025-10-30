// --- Text Routes: routes/textRoutes.js ---

const express = require('express');
const router = express.Router();
const { getTextChunks } = require('../controllers/textController');

// Map the POST request for '/api/text/chunks' to the getTextChunks controller function
router.route('/chunks').post(getTextChunks);

module.exports = router;

