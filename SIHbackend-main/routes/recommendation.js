const express = require("express");
const router = express.Router();
const Internship = require("../models/internship");
const { recommendInternships } = require("../utils/aiHelper");

// POST route: recommend internships based on skills

// POST route: recommend top 5 internships based on user input
// POST route: recommend top 5 internships based on user input (skills, education, interests, preferredLocations)
router.post("/", async (req, res) => {
  try {
    const { skills, education, interests, preferredLocations } = req.body;
    if (!skills || !Array.isArray(skills) || skills.length === 0) {
      return res.status(400).json({ error: "No skills provided in request body." });
    }
    const userProfile = { skills, education, interests, preferredLocations };
    const internships = await Internship.find(); // fetch all internships from DB
    const recommended = recommendInternships(userProfile, internships);
    // Return only top 5 recommendations
    res.json(recommended.slice(0, 5));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;