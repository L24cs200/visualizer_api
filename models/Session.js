// --- Session Model: models/Session.js ---

const mongoose = require('mongoose');

// Define the schema for the Session collection
const sessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId, // Establishes a relationship to a User
    required: true,
    ref: 'User', // The 'ref' option tells Mongoose which model to use during population
  },
  wpm: {
    type: Number,
    required: [true, 'Words Per Minute (WPM) value is required.'],
  },
  progress: {
    type: String, // Can store flexible text like "25%" or "Chapter 5"
    required: [true, 'Progress description is required.'],
    trim: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

// Create and export the Session model
const Session = mongoose.model('Session', sessionSchema);
module.exports = Session;

