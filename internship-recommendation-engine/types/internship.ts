export interface CandidateProfile {
  name: string
  education: string
  skills: string[]
  interests: string[]
  location: string
  preferredLocations: string[]
}

export interface Internship {
  id: string
  title: string
  company: string
  description: string
  location: string
  type: "Remote" | "On-site" | "Hybrid"
  duration: string
  stipend: string
  requiredSkills: string[]
  sector: string
  educationLevel: string[]
  applicationDeadline: string
  matchScore?: number
  matchReasons?: string[]
  aiInsights?: string
}

export interface RecommendationResult {
  internship: Internship
  matchReasons: string[]
  score: number
}
