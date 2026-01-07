const mongoose = require("mongoose");

const TripSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  destination: {
    type: String,
    required: true
  },

  days: {
    type: Number,
    required: true
  },

  mood: {
    type: String,
    default: "N/A"
  },

  itinerary: {
    type: [String], // day-wise text
    default: []
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Trip", TripSchema);
