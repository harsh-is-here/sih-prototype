
// Cleaned up: Only one set of code should be active
const express = require("express");
const cors = require("cors");
const internshipRoutes = require("./routes/internship");
const app = express();
app.use(cors()); // allow all frontend request
app.use(express.json());

// MongoDB Connection
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://omrajora671:1513OMKUMARr@cluster0.pf3knek.mongodb.net/SIHdb?retryWrites=true&w=majority&appName=cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch(err => console.error("❌ MongoDB Connection Error:", err));

// Student Schema
const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  location: String,
  skills: [String]
});

const Student = mongoose.model("Student", StudentSchema);

// ✅ Internship Model import (seed test ke liye)
const Internship = require("./models/internship");

// Home Route
app.get("/", (req, res) => {
  res.json({ message: "Internship Recommendation Engine Backend Running 🚀" });
});

// Register Student
app.post("/register", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.json({ message: "User registered successfully", user: newStudent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Existing routes
app.use("/api/internships", internshipRoutes);

// Add this for recommendation API
const recommendationRoutes = require("./routes/recommendation");
app.use("/api/recommend", recommendationRoutes); 
// Test Seed Data Route (for debugging) - Remove in production
app.get("/ping", (req, res) => {
  console.log("✅ Ping route hit hua");
  res.send("pong");
});
//
app.get("/api/test-seed", async (req, res) => {
  try {
    console.log("✅ /api/test-seed route hit hua");   // 👈 yeh add karo
    const data = await Internship.find().limit(5);
    console.log("✅ Internship data mila:", data);    // 👈 yeh add karo
    res.json(data);
  } catch (err) {
    console.error("❌ Error in /api/test-seed:", err); // 👈 yeh add karo
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));