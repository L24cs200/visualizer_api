// --- Text Processing Utility: utils/textProcessor.js ---

/**
 * Splits a given text into an array of chunks.
 *
 * @param {string} text - The input string to be chunked.
 * @param {number} [chunkSize=1] - The desired number of words in each chunk.
 * @returns {string[]} An array of strings, where each string is a chunk.
 */
const processText = (text, chunkSize = 1) => {
  // Validate input: return empty array if text is not a non-empty string
  if (!text || typeof text !== 'string') {
    return [];
  }
  // Ensure chunkSize is a positive integer, defaulting to 1
  const size = Math.max(1, parseInt(chunkSize, 10) || 1);

  // Trim whitespace and split the text into an array of words
  const words = text.trim().split(/\s+/);
  const chunks = [];

  // Group words into chunks of the specified size
  for (let i = 0; i < words.length; i += size) {
    const chunk = words.slice(i, i + size).join(' ');
    chunks.push(chunk);
  }

  return chunks;
};

module.exports = { processText };

