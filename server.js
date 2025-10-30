// --- Main Server File: server.js ---

// Import required packages
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

// Load environment variables from .env file
dotenv.config();

// Import route handlers
const textRoutes = require('./routes/textRoutes');
const userRoutes = require('./routes/userRoutes');
const sessionRoutes = require('./routes/sessionRoutes');

// --- Express App Initialization ---
const app = express();

// --- Core Middleware ---
// Enable Cross-Origin Resource Sharing (CORS) to allow requests from frontend clients
app.use(cors());
// Enable the Express app to parse JSON formatted request bodies
app.use(express.json());

// --- API Routes ---
// Mount the imported route handlers to their specific base paths
app.use('/api/text', textRoutes);
app.use('/api/user', userRoutes);
app.use('/api/session', sessionRoutes);

// --- Root Endpoint for Health Check ---
app.get('/', (req, res) => {
  res.status(200).json({ message: 'SpeedReader API is running successfully.' });
});

// --- MongoDB Database Connection Function ---
const connectDB = async () => {
  try {
    // Attempt to connect to the MongoDB database using the URI from environment variables
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    // Exit the Node.js process with a failure code if the connection fails
    process.exit(1);
  }
};

// --- Start the Server ---
const PORT = process.env.PORT || 5000;

// Connect to the database first, then start the Express server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
  });
});

