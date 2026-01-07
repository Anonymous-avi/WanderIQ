const express = require("express");
const router = express.Router();
const data = require("../data/destinations.json");

router.get("/:place", (req, res) => {
  const place = req.params.place;
  if (!data[place]) {
    return res.status(404).json({ error: "Destination not found" });
  }
  res.json(data[place]);
});

module.exports = router;
