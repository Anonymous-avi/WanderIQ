const express = require("express");
const mongoose = require("mongoose");
const auth = require("../middleware/authMiddleware");
const Trip = require("../models/Trip");
const { generateItinerary } = require("../services/aiPlanner");

const router = express.Router();

/* =========================
   CREATE TRIP
========================= */
router.post("/create", auth, async (req, res) => {
  try {
    const { destination, days, mood } = req.body;

    if (!destination || !days) {
      return res.status(400).json({ msg: "Missing fields" });
    }

    const itinerary = await generateItinerary(destination, days, mood);

    const trip = new Trip({
      user: req.user,
      destination,
      days,
      mood,
      itinerary
    });

    await trip.save();
    res.json(trip);
  } catch (err) {
    console.error("CREATE TRIP ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

/* =========================
   GET ALL MY TRIPS
========================= */
router.get("/my", auth, async (req, res) => {
  try {
    const trips = await Trip.find({ user: req.user })
      .sort({ createdAt: -1 });

    res.json(trips);
  } catch (err) {
    console.error("GET MY TRIPS ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

/* =========================
   GET SINGLE TRIP BY ID
========================= */
router.get("/:id", auth, async (req, res) => {
  const { id } = req.params;

  // ✅ Prevent CastError
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ msg: "Invalid trip ID" });
  }

  try {
    const trip = await Trip.findOne({
      _id: id,
      user: req.user
    });

    if (!trip) {
      return res.status(404).json({ msg: "Trip not found" });
    }

    res.json(trip);
  } catch (err) {
    console.error("GET TRIP ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

/* =========================
   DELETE TRIP
========================= */
router.delete("/:id", auth, async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ msg: "Invalid trip ID" });
  }

  try {
    const deleted = await Trip.findOneAndDelete({
      _id: id,
      user: req.user
    });

    if (!deleted) {
      return res.status(404).json({ msg: "Trip not found" });
    }

    res.json({ msg: "Trip deleted" });
  } catch (err) {
    console.error("DELETE TRIP ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
