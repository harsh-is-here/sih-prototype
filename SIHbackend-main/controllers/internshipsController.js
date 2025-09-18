const Internship = require("../models/internship");

// GET: fetch all internships
const getInternships = async (req, res) => {
  try {
    const internships = await Internship.find();
    res.json(internships);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST: add new internship
const addInternship = async (req, res) => {
  try {
    const newInternship = new Internship(req.body);
    await newInternship.save();
    res.status(201).json(newInternship);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getInternships, addInternship };