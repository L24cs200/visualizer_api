// --- Text Controller: controllers/textController.js ---

const { processText } = require('../utils/textProcessor');

/**
 * @desc    Splits text into chunks.
 * @route   POST /api/text/chunks
 * @access  Public
 */
const getTextChunks = (req, res) => {
  try {
    const { text, chunkSize } = req.body;

    // Validate that the 'text' field exists in the request body
    if (text === undefined || text === null) {
      return res.status(400).json({ message: 'The "text" field is required.' });
    }

    // Use the utility function to perform the chunking logic
    const chunks = processText(String(text), chunkSize);

    // Send the resulting chunks back to the client
    res.status(200).json({ chunks });
  } catch (error) {
    console.error(`Error in getTextChunks controller: ${error.message}`);
    res.status(500).json({ message: 'An internal server error occurred while processing the text.' });
  }
};

module.exports = { getTextChunks };

