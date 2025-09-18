import type { Internship } from "@/types/internship"

export class InternshipDatabase {
  private static internships: Internship[] = [
    {
      id: "1",
      title: "Software Development Intern",
      company: "TechCorp India",
      description: "Work on web applications using React and Node.js. Learn modern development practices.",
      location: "Bangalore",
      type: "On-site",
      duration: "3 months",
      stipend: "₹15,000/month",
      requiredSkills: ["Programming", "Communication"],
      sector: "Technology",
      educationLevel: ["undergraduate", "graduate"],
      applicationDeadline: "2024-12-31",
    },
    {
      id: "2",
      title: "Digital Marketing Intern",
      company: "MarketPro Solutions",
      description: "Create social media campaigns and analyze marketing metrics.",
      location: "Mumbai",
      type: "Hybrid",
      duration: "4 months",
      stipend: "₹12,000/month",
      requiredSkills: ["Marketing", "Communication", "Data Analysis"],
      sector: "Marketing",
      educationLevel: ["undergraduate", "graduate", "postgraduate"],
      applicationDeadline: "2024-11-30",
    },
    {
      id: "3",
      title: "Data Science Intern",
      company: "Analytics Hub",
      description: "Work with large datasets and build predictive models using Python.",
      location: "Delhi",
      type: "Remote",
      duration: "6 months",
      stipend: "₹18,000/month",
      requiredSkills: ["Data Analysis", "Programming", "Research"],
      sector: "Technology",
      educationLevel: ["graduate", "postgraduate"],
      applicationDeadline: "2024-12-15",
    },
    {
      id: "4",
      title: "UI/UX Design Intern",
      company: "Creative Studios",
      description: "Design user interfaces for mobile and web applications.",
      location: "Pune",
      type: "On-site",
      duration: "3 months",
      stipend: "₹10,000/month",
      requiredSkills: ["Design", "Communication"],
      sector: "Technology",
      educationLevel: ["diploma", "undergraduate", "graduate"],
      applicationDeadline: "2024-11-25",
    },
    {
      id: "5",
      title: "Content Writing Intern",
      company: "Media House",
      description: "Write articles, blogs, and marketing content for various platforms.",
      location: "Remote",
      type: "Remote",
      duration: "4 months",
      stipend: "₹8,000/month",
      requiredSkills: ["Writing", "Communication", "Research"],
      sector: "Media",
      educationLevel: ["12th", "undergraduate", "graduate"],
      applicationDeadline: "2024-12-10",
    },
    {
      id: "6",
      title: "Finance Intern",
      company: "FinanceFirst Bank",
      description: "Assist with financial analysis and reporting tasks.",
      location: "Chennai",
      type: "On-site",
      duration: "5 months",
      stipend: "₹14,000/month",
      requiredSkills: ["Finance", "Data Analysis", "Communication"],
      sector: "Finance",
      educationLevel: ["undergraduate", "graduate", "postgraduate"],
      applicationDeadline: "2024-12-20",
    },
    {
      id: "7",
      title: "Healthcare Research Intern",
      company: "MedResearch Institute",
      description: "Support clinical research projects and data collection.",
      location: "Hyderabad",
      type: "On-site",
      duration: "6 months",
      stipend: "₹16,000/month",
      requiredSkills: ["Research", "Data Analysis", "Communication"],
      sector: "Healthcare",
      educationLevel: ["graduate", "postgraduate"],
      applicationDeadline: "2024-11-28",
    },
    {
      id: "8",
      title: "Sales & Marketing Intern",
      company: "GrowthCo",
      description: "Support sales team and develop marketing strategies.",
      location: "Ahmedabad",
      type: "Hybrid",
      duration: "3 months",
      stipend: "₹11,000/month",
      requiredSkills: ["Sales", "Marketing", "Communication"],
      sector: "Marketing",
      educationLevel: ["12th", "diploma", "undergraduate"],
      applicationDeadline: "2024-12-05",
    },
    {
      id: "9",
      title: "Government Policy Intern",
      company: "Policy Think Tank",
      description: "Research government policies and prepare policy briefs.",
      location: "Delhi",
      type: "On-site",
      duration: "4 months",
      stipend: "₹13,000/month",
      requiredSkills: ["Research", "Writing", "Communication"],
      sector: "Government",
      educationLevel: ["graduate", "postgraduate"],
      applicationDeadline: "2024-12-01",
    },
    {
      id: "10",
      title: "Project Management Intern",
      company: "BuildRight Construction",
      description: "Assist project managers with planning and coordination.",
      location: "Jaipur",
      type: "On-site",
      duration: "5 months",
      stipend: "₹12,500/month",
      requiredSkills: ["Project Management", "Communication", "Research"],
      sector: "Manufacturing",
      educationLevel: ["diploma", "undergraduate", "graduate"],
      applicationDeadline: "2024-11-22",
    },
    {
      id: "11",
      title: "EdTech Product Intern",
      company: "LearnTech Solutions",
      description: "Help develop educational technology products and content.",
      location: "Bangalore",
      type: "Hybrid",
      duration: "4 months",
      stipend: "₹17,000/month",
      requiredSkills: ["Programming", "Design", "Communication"],
      sector: "Education",
      educationLevel: ["undergraduate", "graduate"],
      applicationDeadline: "2024-12-08",
    },
    {
      id: "12",
      title: "Non-Profit Program Intern",
      company: "Social Impact Foundation",
      description: "Support community programs and social impact initiatives.",
      location: "Kolkata",
      type: "On-site",
      duration: "6 months",
      stipend: "₹9,000/month",
      requiredSkills: ["Communication", "Research", "Project Management"],
      sector: "Non-profit",
      educationLevel: ["12th", "undergraduate", "graduate"],
      applicationDeadline: "2024-11-30",
    },
    {
      id: "13",
      title: "Startup Operations Intern",
      company: "InnovateCo Startup",
      description: "Work across multiple functions in a fast-paced startup environment.",
      location: "Mumbai",
      type: "On-site",
      duration: "3 months",
      stipend: "₹20,000/month",
      requiredSkills: ["Communication", "Project Management", "Marketing"],
      sector: "Startups",
      educationLevel: ["undergraduate", "graduate"],
      applicationDeadline: "2024-12-12",
    },
    {
      id: "14",
      title: "Manufacturing Process Intern",
      company: "Industrial Solutions Ltd",
      description: "Learn manufacturing processes and quality control methods.",
      location: "Chennai",
      type: "On-site",
      duration: "5 months",
      stipend: "₹13,500/month",
      requiredSkills: ["Research", "Data Analysis", "Communication"],
      sector: "Manufacturing",
      educationLevel: ["diploma", "undergraduate", "graduate"],
      applicationDeadline: "2024-11-27",
    },
    {
      id: "15",
      title: "Remote Tech Support Intern",
      company: "TechSupport Pro",
      description: "Provide technical support to customers via chat and email.",
      location: "Remote",
      type: "Remote",
      duration: "4 months",
      stipend: "₹14,500/month",
      requiredSkills: ["Programming", "Communication", "Research"],
      sector: "Technology",
      educationLevel: ["12th", "diploma", "undergraduate"],
      applicationDeadline: "2024-12-18",
    },
  ]

  static getAllInternships(): Internship[] {
    return this.internships
  }

  static getInternshipById(id: string): Internship | undefined {
    return this.internships.find((internship) => internship.id === id)
  }

  static getInternshipsByLocation(location: string): Internship[] {
    return this.internships.filter(
      (internship) =>
        internship.location.toLowerCase().includes(location.toLowerCase()) || internship.type === "Remote",
    )
  }

  static getInternshipsBySector(sector: string): Internship[] {
    return this.internships.filter((internship) => internship.sector.toLowerCase() === sector.toLowerCase())
  }

  static getInternshipsBySkills(skills: string[]): Internship[] {
    return this.internships.filter((internship) =>
      internship.requiredSkills.some((skill) =>
        skills.some((userSkill) => skill.toLowerCase().includes(userSkill.toLowerCase())),
      ),
    )
  }

  static getInternshipsByEducation(education: string): Internship[] {
    return this.internships.filter((internship) => internship.educationLevel.includes(education))
  }
}
