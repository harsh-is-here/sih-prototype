const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema({
  title: String,
  company: String,
  skillsRequired: [String],
  location: String,
  education: String,
  sectorInterest: String,
  duration: String,
  stipend: String,
  applyLink: String,
  postedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Internship", internshipSchema);