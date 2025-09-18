const mongoose = require("mongoose");
const Internship = require("./models/internship"); // apna model

console.log("🚀 Seeding started...");

// MongoDB Atlas connection
mongoose.connect(
  "mongodb+srv://omrajora671:1513OMKUMARr@cluster0.pf3knek.mongodb.net/SIHdb?retryWrites=true&w=majority",
  { useNewUrlParser: true, useUnifiedTopology: true }
);

// Skills (UI ke hisaab se)
const skillsList = [
  "Programming", "Data Analysis", "Marketing", "Design", "Writing",
  "Communication", "Project Management", "Research", "Finance", "Sales"
];

// Education Levels
const educationLevels = [
  "B.Tech", "M.Tech", "B.Sc", "M.Sc", "MCA", "MBA", "PhD"
];

// Sector Interests (UI ke hisaab se)
const sectorInterests = [
  "Technology", "Healthcare", "Finance", "Education", "Marketing",
  "Government", "Manufacturing", "Startups", "Non-profit", "Media", "Research", "Sales"
];

// States + Cities + Remote Work
const workLocations = [
  "Remote Work",
  "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Pune", "Chennai",
  "Lucknow", "Kanpur", "Varanasi", "Agra", "Allahabad", "Bareilly", "Ghaziabad", "Meerut",
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat"
];

// Generate 150 internships
const internships = Array.from({ length: 150 }, (_, i) => ({
  title: `Internship Role ${i + 1}`,
  company: `Company ${i + 1}`,
  skillsRequired: [
    skillsList[Math.floor(Math.random() * skillsList.length)],
    skillsList[Math.floor(Math.random() * skillsList.length)]
  ],
  location: workLocations[Math.floor(Math.random() * workLocations.length)],
  education: educationLevels[Math.floor(Math.random() * educationLevels.length)],
  sectorInterest: sectorInterests[Math.floor(Math.random() * sectorInterests.length)],
  duration: `${Math.floor(Math.random() * 6) + 1} months`,
  stipend: `${5000 + Math.floor(Math.random() * 10000)} INR`,
  applyLink: `https://company${i + 1}.com/apply`,
}));

// Purana data delete + naya insert
Internship.deleteMany({})
  .then(() => Internship.insertMany(internships))
  .then(() => {
    console.log("✅ 150 Internships inserted successfully!");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ Error inserting internships:", err);
    mongoose.connection.close();
  });