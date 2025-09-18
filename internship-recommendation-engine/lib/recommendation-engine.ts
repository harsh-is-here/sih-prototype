import type { CandidateProfile, Internship, RecommendationResult } from "@/types/internship"

export class RecommendationEngine {
  private calculateSkillMatch(candidateSkills: string[], requiredSkills: string[]): number {
    if (candidateSkills.length === 0 || requiredSkills.length === 0) return 0

    const matches = candidateSkills.filter((skill) =>
      requiredSkills.some(
        (required) =>
          required.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(required.toLowerCase()),
      ),
    )

    return matches.length / requiredSkills.length
  }

  private calculateInterestMatch(candidateInterests: string[], internshipSector: string): number {
    if (candidateInterests.length === 0) return 0.5 // neutral if no interests specified

    return candidateInterests.some((interest) => interest.toLowerCase() === internshipSector.toLowerCase()) ? 1 : 0
  }

  private calculateLocationMatch(
    candidatePreferences: string[],
    candidateLocation: string,
    internshipLocation: string,
    internshipType: string,
  ): number {
    // Remote work always gets high location score
    if (internshipType === "Remote") return 1

    // Check if internship location matches candidate's current location
    if (candidateLocation && internshipLocation.toLowerCase().includes(candidateLocation.toLowerCase())) {
      return 1
    }

    // Check if internship location is in candidate's preferred locations
    if (candidatePreferences.length > 0) {
      return candidatePreferences.some(
        (pref) => internshipLocation.toLowerCase().includes(pref.toLowerCase()) || pref.toLowerCase() === "remote",
      )
        ? 0.8
        : 0.2
    }

    return 0.5 // neutral if no preferences specified
  }

  private calculateEducationMatch(candidateEducation: string, requiredEducation: string[]): number {
    if (requiredEducation.includes(candidateEducation)) return 1

    // Education hierarchy matching
    const educationLevels = ["12th", "diploma", "undergraduate", "graduate", "postgraduate"]
    const candidateLevel = educationLevels.indexOf(candidateEducation)

    if (candidateLevel === -1) return 0.5

    // Check if candidate's education level meets any of the requirements
    const meetsRequirement = requiredEducation.some((req) => {
      const reqLevel = educationLevels.indexOf(req)
      return reqLevel !== -1 && candidateLevel >= reqLevel
    })

    return meetsRequirement ? 0.8 : 0.3
  }

  private generateMatchReasons(
    profile: CandidateProfile,
    internship: Internship,
    skillMatch: number,
    interestMatch: number,
    locationMatch: number,
    educationMatch: number,
  ): string[] {
    const reasons: string[] = []

    if (skillMatch > 0.5) {
      const matchingSkills = profile.skills.filter((skill) =>
        internship.requiredSkills.some(
          (required) =>
            required.toLowerCase().includes(skill.toLowerCase()) ||
            skill.toLowerCase().includes(required.toLowerCase()),
        ),
      )
      reasons.push(`Your skills match: ${matchingSkills.join(", ")}`)
    }

    if (interestMatch > 0.5) {
      reasons.push(`Matches your interest in ${internship.sector}`)
    }

    if (locationMatch > 0.8) {
      if (internship.type === "Remote") {
        reasons.push("Remote work opportunity")
      } else {
        reasons.push(`Located in your preferred area: ${internship.location}`)
      }
    }

    if (educationMatch > 0.7) {
      reasons.push("Suitable for your education level")
    }

    if (internship.type === "Hybrid") {
      reasons.push("Flexible hybrid work arrangement")
    }

    return reasons
  }

  public getRecommendations(profile: CandidateProfile, internships: Internship[], maxResults = 5): Internship[] {
    const scoredInternships: RecommendationResult[] = internships.map((internship) => {
      const skillMatch = this.calculateSkillMatch(profile.skills, internship.requiredSkills)
      const interestMatch = this.calculateInterestMatch(profile.interests, internship.sector)
      const locationMatch = this.calculateLocationMatch(
        profile.preferredLocations,
        profile.location,
        internship.location,
        internship.type,
      )
      const educationMatch = this.calculateEducationMatch(profile.education, internship.educationLevel)

      // Weighted scoring system
      const weights = {
        skills: 0.35, // Most important
        education: 0.25, // Second most important
        location: 0.25, // Important for practical reasons
        interest: 0.15, // Nice to have
      }

      const totalScore =
        skillMatch * weights.skills +
        educationMatch * weights.education +
        locationMatch * weights.location +
        interestMatch * weights.interest

      const matchReasons = this.generateMatchReasons(
        profile,
        internship,
        skillMatch,
        interestMatch,
        locationMatch,
        educationMatch,
      )

      return {
        internship: { ...internship, matchScore: Math.round(totalScore * 100) },
        matchReasons,
        score: totalScore,
      }
    })

    // Sort by score and return top results
    const topRecommendations = scoredInternships
      .sort((a, b) => b.score - a.score)
      .slice(0, maxResults)
      .map((result) => result.internship)

    return topRecommendations
  }

  public explainRecommendation(profile: CandidateProfile, internship: Internship): string[] {
    const skillMatch = this.calculateSkillMatch(profile.skills, internship.requiredSkills)
    const interestMatch = this.calculateInterestMatch(profile.interests, internship.sector)
    const locationMatch = this.calculateLocationMatch(
      profile.preferredLocations,
      profile.location,
      internship.location,
      internship.type,
    )
    const educationMatch = this.calculateEducationMatch(profile.education, internship.educationLevel)

    return this.generateMatchReasons(profile, internship, skillMatch, interestMatch, locationMatch, educationMatch)
  }
}
