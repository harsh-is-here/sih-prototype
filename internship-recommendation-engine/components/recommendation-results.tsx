"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Clock, IndianRupee, Building2, GraduationCap, Star } from "lucide-react"
import type { Internship } from "@/types/internship"

interface RecommendationResultsProps {
  recommendations: Internship[]
  onBack: () => void
}

export function RecommendationResults({ recommendations, onBack }: RecommendationResultsProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "Remote":
        return "bg-success/20 text-success border-success/30"
      case "Hybrid":
        return "bg-info/20 text-info border-info/30"
      case "On-site":
        return "bg-warning/20 text-warning border-warning/30"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getMatchScoreColor = (score: number) => {
    if (score >= 80) return "text-success"
    if (score >= 60) return "text-info"
    if (score >= 40) return "text-warning"
    return "text-muted-foreground"
  }

  const getCardBorderColor = (index: number) => {
    switch (index) {
      case 0:
        return "border-2 border-primary/30 shadow-primary/10"
      case 1:
        return "border-2 border-secondary/30 shadow-secondary/10"
      case 2:
        return "border-2 border-accent/30 shadow-accent/10"
      default:
        return "border-2 border-border shadow-lg"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/20">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex items-center gap-2 bg-card hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {"Back to Form"}
        </Button>
        <div className="text-right">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {"Your Recommendations"}
          </h2>
          <p className="text-muted-foreground">{`${recommendations.length} perfect matches found for you`}</p>
        </div>
      </div>

      {/* Results */}
      {recommendations.length === 0 ? (
        <Card className="text-center py-12 border-2 border-destructive/20">
          <CardContent>
            <div className="space-y-4">
              <div className="w-32 h-32 mx-auto mb-4">
                <svg viewBox="0 0 200 200" className="w-full h-auto">
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="oklch(0.95 0.02 180)"
                    stroke="oklch(0.65 0.15 200)"
                    strokeWidth="2"
                  />
                  <circle cx="75" cy="85" r="8" fill="oklch(0.65 0.15 200)" />
                  <circle cx="125" cy="85" r="8" fill="oklch(0.65 0.15 200)" />
                  <path
                    d="M70 130 Q100 110 130 130"
                    stroke="oklch(0.65 0.15 200)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M60 60 L140 140 M140 60 L60 140"
                    stroke="oklch(0.6 0.25 15)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground">{"No matches found"}</h3>
              <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
                {"We couldn't find internships matching your criteria. Try adjusting your preferences or skills."}
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {recommendations.map((internship, index) => (
            <Card
              key={internship.id}
              className={`hover:shadow-xl transition-all duration-300 ${getCardBorderColor(index)}`}
            >
              <CardHeader className="bg-gradient-to-r from-card to-muted/30">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`text-sm font-bold px-3 py-1 rounded-full ${
                          index === 0
                            ? "gradient-primary text-white"
                            : index === 1
                              ? "gradient-secondary text-white"
                              : index === 2
                                ? "gradient-accent text-white"
                                : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {index === 0
                          ? "🥇 Best Match"
                          : index === 1
                            ? "🥈 Great Match"
                            : index === 2
                              ? "🥉 Good Match"
                              : `#${index + 1}`}
                      </div>
                      {internship.matchScore && (
                        <div className="flex items-center gap-1 bg-card px-2 py-1 rounded-full border">
                          <Star className="h-4 w-4 text-warning fill-current" />
                          <span className={`font-semibold ${getMatchScoreColor(internship.matchScore)}`}>
                            {`${internship.matchScore}% match`}
                          </span>
                        </div>
                      )}
                    </div>
                    <CardTitle className="text-xl text-balance leading-tight text-foreground">
                      {internship.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Building2 className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground font-medium">{internship.company}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className={`${getTypeColor(internship.type)} font-medium border-2`}>
                    {internship.type}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Description */}
                <p className="text-foreground leading-relaxed">{internship.description}</p>

                {/* Key Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 border-t border-border">
                  <div className="flex items-center gap-2 p-2 bg-primary/5 rounded-lg">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{internship.location}</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-secondary/5 rounded-lg">
                    <Clock className="h-4 w-4 text-secondary" />
                    <span className="text-sm font-medium text-foreground">{internship.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-success/5 rounded-lg">
                    <IndianRupee className="h-4 w-4 text-success" />
                    <span className="text-sm font-medium text-foreground">{internship.stipend}</span>
                  </div>
                </div>

                {/* Skills Required */}
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">{"Skills Required:"}</h4>
                  <div className="flex flex-wrap gap-2">
                    {internship.requiredSkills.map((skill, skillIndex) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className={`text-xs border ${
                          skillIndex % 4 === 0
                            ? "bg-primary/10 text-primary border-primary/30"
                            : skillIndex % 4 === 1
                              ? "bg-secondary/10 text-secondary border-secondary/30"
                              : skillIndex % 4 === 2
                                ? "bg-accent/10 text-accent border-accent/30"
                                : "bg-info/10 text-info border-info/30"
                        }`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Education & Sector */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-3 bg-accent/5 rounded-lg border border-accent/20">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{"Sector:"}</h4>
                    <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                      {internship.sector}
                    </Badge>
                  </div>
                  <div className="p-3 bg-info/5 rounded-lg border border-info/20">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{"Education Level:"}</h4>
                    <div className="flex items-center gap-1">
                      <GraduationCap className="h-3 w-3 text-info" />
                      <span className="text-sm text-info font-medium">{internship.educationLevel.join(", ")}</span>
                    </div>
                  </div>
                </div>

                {/* Application Deadline */}
                <div className="bg-gradient-to-r from-warning/10 to-destructive/10 p-4 rounded-lg border border-warning/20">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{"Application Deadline:"}</span>
                    <span className="text-sm font-semibold text-destructive">
                      {new Date(internship.applicationDeadline).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <Button
                    className="w-full md:w-auto gradient-primary hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl"
                    size="lg"
                  >
                    <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {"Apply Now"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-center pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={onBack}
          size="lg"
          className="border-2 border-primary/30 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
        >
          {"Search Again"}
        </Button>
        <Button variant="secondary" size="lg" className="gradient-secondary hover:opacity-90 transition-opacity">
          {"Save Recommendations"}
        </Button>
      </div>
    </div>
  )
}
