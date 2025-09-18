"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, User, GraduationCap, MapPin, Briefcase, Navigation } from "lucide-react"
import type { CandidateProfile } from "@/types/internship"

interface CandidateFormProps {
  onSubmit: (profile: CandidateProfile) => void
  isLoading: boolean
}

export function CandidateForm({ onSubmit, isLoading }: CandidateFormProps) {
  const [formData, setFormData] = useState<CandidateProfile>({
    name: "",
    education: "",
    skills: [],
    interests: [],
    location: "",
    preferredLocations: [],
  })

  const [selectedState, setSelectedState] = useState("")
  const [availableCities, setAvailableCities] = useState<string[]>([])
  const [isDetectingLocation, setIsDetectingLocation] = useState(false)

  const skillOptions = [
    "Programming",
    "Data Analysis",
    "Marketing",
    "Design",
    "Writing",
    "Communication",
    "Project Management",
    "Research",
    "Sales",
    "Finance",
  ]

  const interestOptions = [
    "Technology",
    "Healthcare",
    "Finance",
    "Education",
    "Marketing",
    "Government",
    "Non-profit",
    "Startups",
    "Manufacturing",
    "Media",
  ]

  const indianStatesAndCities = {
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Tirupati"],
    "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat", "Tezpur", "Bomdila"],
    Assam: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia"],
    Bihar: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Bihar Sharif"],
    Chhattisgarh: ["Raipur", "Bhilai", "Korba", "Bilaspur", "Durg", "Rajnandgaon"],
    Goa: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar"],
    Haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar"],
    "Himachal Pradesh": ["Shimla", "Dharamshala", "Solan", "Mandi", "Kullu", "Hamirpur"],
    Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh"],
    Karnataka: ["Bangalore", "Mysore", "Hubli", "Mangalore", "Belgaum", "Gulbarga", "Davangere"],
    Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Palakkad", "Alappuzha"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Dewas"],
    Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Solapur", "Thane", "Kolhapur"],
    Manipur: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"],
    Meghalaya: ["Shillong", "Tura", "Jowai", "Nongpoh"],
    Mizoram: ["Aizawl", "Lunglei", "Saiha", "Champhai"],
    Nagaland: ["Kohima", "Dimapur", "Mokokchung", "Tuensang"],
    Odisha: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri"],
    Punjab: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali"],
    Rajasthan: ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Udaipur", "Ajmer", "Bhilwara"],
    Sikkim: ["Gangtok", "Namchi", "Gyalshing", "Mangan"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Erode"],
    Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Mahbubnagar"],
    Tripura: ["Agartala", "Dharmanagar", "Udaipur", "Kailashahar"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Meerut", "Allahabad", "Bareilly"],
    Uttarakhand: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Kashipur"],
    "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Malda", "Bardhaman"],
    Delhi: ["New Delhi", "Central Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi"],
    "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Udhampur"],
    Ladakh: ["Leh", "Kargil"],
    "Andaman and Nicobar Islands": ["Port Blair", "Car Nicobar"],
    Chandigarh: ["Chandigarh"],
    "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Diu", "Silvassa"],
    Lakshadweep: ["Kavaratti"],
    Puducherry: ["Puducherry", "Karaikal", "Mahe", "Yanam"],
  }

  useEffect(() => {
    if (selectedState && indianStatesAndCities[selectedState as keyof typeof indianStatesAndCities]) {
      setAvailableCities(indianStatesAndCities[selectedState as keyof typeof indianStatesAndCities])
    } else {
      setAvailableCities([])
    }
  }, [selectedState])

  const handleAutoDetectLocation = () => {
    setIsDetectingLocation(true)

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            // Using a reverse geocoding service (you can replace with your preferred service)
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&localityLanguage=en`,
            )
            const data = await response.json()

            if (data.city && data.principalSubdivision) {
              setFormData((prev) => ({ ...prev, location: `${data.city}, ${data.principalSubdivision}` }))
              setSelectedState(data.principalSubdivision)
            }
          } catch (error) {
            console.error("Error getting location details:", error)
            alert("Could not detect location. Please enter manually.")
          } finally {
            setIsDetectingLocation(false)
          }
        },
        (error) => {
          console.error("Geolocation error:", error)
          alert("Location access denied. Please enter location manually.")
          setIsDetectingLocation(false)
        },
      )
    } else {
      alert("Geolocation is not supported by this browser.")
      setIsDetectingLocation(false)
    }
  }

  const handleSkillChange = (skill: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      skills: checked ? [...prev.skills, skill] : prev.skills.filter((s) => s !== skill),
    }))
  }

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData((prev) => {
      const newInterests = checked ? [...prev.interests, interest] : prev.interests.filter((i) => i !== interest)
      return {
        ...prev,
        interests: newInterests,
      }
    })
  }

  const handleLocationChange = (location: string, checked: boolean) => {
    setFormData((prev) => {
      const newLocations = checked
        ? [...prev.preferredLocations, location]
        : prev.preferredLocations.filter((l) => l !== location)
      return {
        ...prev,
        preferredLocations: newLocations,
      }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.education && formData.skills.length > 0) {
      onSubmit(formData)
    }
  }

  const isFormValid = formData.name && formData.education && formData.skills.length > 0

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <Card className="border-2 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="p-2 bg-primary rounded-full">
              <User className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {"Personal Information"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div>
            <Label htmlFor="name" className="text-base font-medium text-foreground">
              {"Full Name *"}
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="mt-1 text-base border-2 border-border focus:border-primary transition-colors"
              required
            />
          </div>

          <div className="space-y-3">
            <Label className="text-base font-medium text-foreground">{"Current Location"}</Label>

            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Enter your current location"
                value={formData.location}
                onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                className="flex-1 text-base border-2 border-border focus:border-primary transition-colors"
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleAutoDetectLocation}
                disabled={isDetectingLocation}
                className="px-3 border-2 border-primary/20 hover:border-primary hover:bg-primary/5 bg-transparent"
              >
                {isDetectingLocation ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Navigation className="h-4 w-4" />
                )}
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              Click the location icon to auto-detect your current location
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Education */}
      <Card className="border-2 border-secondary/20 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="bg-gradient-to-r from-secondary/10 to-accent/10">
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="p-2 bg-secondary rounded-full">
              <GraduationCap className="h-5 w-5 text-secondary-foreground" />
            </div>
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              {"Education *"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <Select
            value={formData.education}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, education: value }))}
          >
            <SelectTrigger className="text-base border-2 border-border focus:border-secondary transition-colors">
              <SelectValue placeholder="Select your education level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="B.Tech">B.Tech</SelectItem>
              <SelectItem value="M.Tech">M.Tech</SelectItem>
              <SelectItem value="B.Sc">B.Sc</SelectItem>
              <SelectItem value="M.Sc">M.Sc</SelectItem>
              <SelectItem value="MCA">MCA</SelectItem>
              <SelectItem value="MBA">MBA</SelectItem>
              <SelectItem value="PhD">PhD</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card className="border-2 border-accent/20 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="bg-gradient-to-r from-accent/10 to-primary/10">
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="p-2 bg-accent rounded-full">
              <Briefcase className="h-5 w-5 text-accent-foreground" />
            </div>
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              {"Skills * (Select at least one)"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {skillOptions.map((skill) => (
              <div
                key={skill}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-accent/5 transition-colors"
              >
                <Checkbox
                  id={`skill-${skill}`}
                  checked={formData.skills.includes(skill)}
                  onCheckedChange={(checked) => handleSkillChange(skill, checked as boolean)}
                  className="border-2 border-accent data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                />
                <Label htmlFor={`skill-${skill}`} className="text-sm font-normal cursor-pointer text-foreground">
                  {skill}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interests */}
      <Card className="border-2 border-info/20 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="bg-gradient-to-r from-info/10 to-success/10">
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="p-2 bg-info rounded-full">
              <Briefcase className="h-5 w-5 text-info-foreground" />
            </div>
            <span className="bg-gradient-to-r from-info to-success bg-clip-text text-transparent">
              {"Sector Interests"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {interestOptions.map((interest) => (
              <div
                key={interest}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-info/5 transition-colors"
              >
                <Checkbox
                  id={`interest-${interest}`}
                  checked={formData.interests.includes(interest)}
                  onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                  className="border-2 border-info data-[state=checked]:bg-info data-[state=checked]:border-info"
                />
                <Label htmlFor={`interest-${interest}`} className="text-sm font-normal cursor-pointer text-foreground">
                  {interest}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-success/20 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="bg-gradient-to-r from-success/10 to-warning/10">
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="p-2 bg-success rounded-full">
              <MapPin className="h-5 w-5 text-success-foreground" />
            </div>
            <span className="bg-gradient-to-r from-success to-warning bg-clip-text text-transparent">
              {"Preferred Work Locations"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          {/* State Selection */}
          <div>
            <Label className="text-base font-medium text-foreground mb-2 block">{"Select State"}</Label>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="text-base border-2 border-border focus:border-success transition-colors">
                <SelectValue placeholder="Choose a state" />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {Object.keys(indianStatesAndCities).map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Cities Selection */}
          {availableCities.length > 0 && (
            <div>
              <Label className="text-base font-medium text-foreground mb-2 block">
                {"Cities in {selectedState}".replace("{selectedState}", selectedState)}
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-40 overflow-y-auto p-2 border rounded-lg">
                {availableCities.map((city) => (
                  <div
                    key={city}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-success/5 transition-colors"
                  >
                    <Checkbox
                      id={`city-${city}`}
                      checked={formData.preferredLocations.includes(city)}
                      onCheckedChange={(checked) => handleLocationChange(city, checked as boolean)}
                      className="border-2 border-success data-[state=checked]:bg-success data-[state=checked]:border-success"
                    />
                    <Label htmlFor={`city-${city}`} className="text-sm font-normal cursor-pointer text-foreground">
                      {city}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Remote Work Option */}
          <div className="border-t pt-4">
            <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-success/5 transition-colors">
              <Checkbox
                id="remote-work"
                checked={formData.preferredLocations.includes("Remote")}
                onCheckedChange={(checked) => handleLocationChange("Remote", checked as boolean)}
                className="border-2 border-success data-[state=checked]:bg-success data-[state=checked]:border-success"
              />
              <Label htmlFor="remote-work" className="text-base font-medium cursor-pointer text-foreground">
                {"Remote Work"}
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-center pt-4">
        <Button
          type="submit"
          size="lg"
          disabled={!isFormValid || isLoading}
          className="w-full md:w-auto px-8 py-4 text-base font-medium gradient-primary hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              {"Finding Recommendations..."}
            </>
          ) : (
            <>
              <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {"Get My Recommendations"}
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
