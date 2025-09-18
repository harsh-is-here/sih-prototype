"use client"

import { useState } from "react"
import { CandidateForm } from "@/components/candidate-form"
import { RecommendationResults } from "@/components/recommendation-results"
import { MobileNavigation } from "@/components/mobile-navigation"
import { AccessibilityControls } from "@/components/accessibility-controls"
import { InternshipDatabase } from "@/lib/internship-database"
import { RecommendationEngine } from "@/lib/recommendation-engine"
import type { CandidateProfile, Internship } from "@/types/internship"

export default function HomePage() {
  const [recommendations, setRecommendations] = useState<Internship[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Replace with your backend server URL
  const BACKEND_URL = "http://localhost:5000/api/recommend";

  const handleFormSubmit = async (profile: CandidateProfile) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(BACKEND_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      });
      if (!response.ok) {
        throw new Error("Server error");
      }
      const data = await response.json();
      // Expecting backend to return an array of internships
      if (!data || !Array.isArray(data) || data.length === 0) {
        setError("No matching internships found. Try adjusting your preferences.");
        setRecommendations([]);
      } else {
        setRecommendations(data);
      }
      setShowResults(true);
    } catch (error) {
      console.error("Recommendation error:", error);
      setError("Failed to get recommendations. Please try again.");
      setRecommendations([]);
      setShowResults(true);
    } finally {
      setIsLoading(false);
    }
  } 

  const handleBackToForm = () => {
    setShowResults(false)
    setRecommendations([])
    setError(null)
  }

  const handleMobileNavigate = (view: "form" | "results") => {
    if (view === "form") {
      handleBackToForm()
    } else if (view === "results" && recommendations.length > 0) {
      setShowResults(true)
    }
  }

  return (
    <>
      <AccessibilityControls />

      <main className="min-h-screen bg-background pb-20 md:pb-6">
        {/* Hero Section */}
        <div className="hero-section py-12 mb-8">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 text-center lg:text-left">
                <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                  {"Find Your Perfect "}
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {"Internship"}
                  </span>
                </h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-6">
                  {"Get personalized internship recommendations from our curated database of opportunities"}
                </p>

                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  <div className="flex items-center gap-2 bg-success/10 text-success px-4 py-2 rounded-full">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {"Smart Algorithm Matching"}
                  </div>
                  <div className="flex items-center gap-2 bg-info/10 text-info px-4 py-2 rounded-full">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {"Instant Results"}
                  </div>
                  <div className="flex items-center gap-2 bg-warning/10 text-warning px-4 py-2 rounded-full">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287zM10 13a3 3 0 100-6 3 3 0 000 6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {"Curated Database"}
                  </div>
                </div>
              </div>

              {/* Colorful Vector Illustration */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <svg viewBox="0 0 400 300" className="w-full h-auto">
                    {/* Background circles */}
                    <circle cx="100" cy="80" r="40" fill="oklch(0.7 0.2 60)" opacity="0.2" />
                    <circle cx="300" cy="200" r="30" fill="oklch(0.65 0.15 200)" opacity="0.3" />
                    <circle cx="350" cy="50" r="25" fill="oklch(0.6 0.18 140)" opacity="0.2" />

                    {/* Main illustration - Person with laptop */}
                    <rect x="150" y="180" width="100" height="80" rx="10" fill="oklch(0.55 0.18 280)" />
                    <rect x="160" y="190" width="80" height="50" rx="5" fill="oklch(0.98 0.02 120)" />

                    {/* Person */}
                    <circle cx="200" cy="140" r="25" fill="oklch(0.8 0.1 30)" />
                    <rect x="185" y="165" width="30" height="40" rx="15" fill="oklch(0.65 0.15 200)" />

                    {/* Floating elements representing internships */}
                    <rect x="50" y="50" width="60" height="40" rx="8" fill="oklch(0.7 0.2 60)" opacity="0.9" />
                    <text x="80" y="75" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                      Tech
                    </text>

                    <rect x="280" y="80" width="60" height="40" rx="8" fill="oklch(0.6 0.18 140)" opacity="0.9" />
                    <text x="310" y="105" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                      Design
                    </text>

                    <rect x="320" y="180" width="60" height="40" rx="8" fill="oklch(0.65 0.15 200)" opacity="0.9" />
                    <text x="350" y="205" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                      Finance
                    </text>

                    <rect x="20" y="200" width="60" height="40" rx="8" fill="oklch(0.6 0.25 15)" opacity="0.9" />
                    <text x="50" y="225" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                      Marketing
                    </text>

                    {/* Connection lines */}
                    <path
                      d="M110 70 L185 155"
                      stroke="oklch(0.55 0.18 280)"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      opacity="0.6"
                    />
                    <path
                      d="M280 100 L215 155"
                      stroke="oklch(0.6 0.18 140)"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      opacity="0.6"
                    />
                    <path
                      d="M320 200 L215 165"
                      stroke="oklch(0.65 0.15 200)"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      opacity="0.6"
                    />
                    <path
                      d="M80 220 L185 165"
                      stroke="oklch(0.6 0.25 15)"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      opacity="0.6"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-6 max-w-4xl">
          {/* Main Content */}
          {!showResults ? (
            <CandidateForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          ) : (
            <>
              {error && (
                <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 text-destructive rounded-lg text-center font-medium">
                  {error}
                </div>
              )}
              <RecommendationResults recommendations={recommendations} onBack={handleBackToForm} />
            </>
          )}
        </div>

        {/* Colorful Features Section */}
        <div className="feature-section py-16 mt-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
              {"Why Choose Our Platform?"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-card rounded-xl shadow-lg border border-border">
                <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{"Smart Matching"}</h3>
                <p className="text-muted-foreground">
                  {"Advanced algorithm matches your skills with perfect opportunities"}
                </p>
              </div>

              <div className="text-center p-6 bg-card rounded-xl shadow-lg border border-border">
                <div className="w-16 h-16 mx-auto mb-4 gradient-secondary rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{"Curated List"}</h3>
                <p className="text-muted-foreground">{"Get 5 top recommendations instead of overwhelming lists"}</p>
              </div>

              <div className="text-center p-6 bg-card rounded-xl shadow-lg border border-border">
                <div className="w-16 h-16 mx-auto mb-4 gradient-accent rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{"User Friendly"}</h3>
                <p className="text-muted-foreground">{"Simple interface designed for all digital literacy levels"}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileNavigation currentView={showResults ? "results" : "form"} onNavigate={handleMobileNavigate} />
    </>
  )
}
