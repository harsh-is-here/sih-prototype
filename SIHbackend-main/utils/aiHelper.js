// Multi-factor recommendation: skills, education, sector, location
const recommendInternships = (userProfile, internships) => {
  const { skills = [], education = '', interests = [], preferredLocations = [] } = userProfile;
  const scored = internships.map(internship => {
    let score = 0;
    // Skills match
    const skillMatches = internship.skillsRequired.filter(skill => skills.includes(skill)).length;
    score += skillMatches * 3; // skills are most important
    // Education match
    if (education && internship.education && internship.education === education) score += 2;
    // Sector/Interest match
    if (internship.sectorInterest && interests.includes(internship.sectorInterest)) score += 2;
    // Location match
    if (preferredLocations.includes(internship.location)) score += 1;
    return { ...internship._doc, score };
  });
  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);
  // Only return those with a positive score
  return scored.filter(i => i.score > 0);
};

module.exports = { recommendInternships };