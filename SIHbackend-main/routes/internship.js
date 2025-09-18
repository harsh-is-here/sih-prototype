const express = require("express");
const router = express.Router();
const { getInternships, addInternship } = require("../controllers/internshipsController");

// Fetch all internships
router.get("/", getInternships);

// Add new internship
router.post("/", addInternship);

module.exports = router;