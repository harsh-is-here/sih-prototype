"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Mail, Phone, MapPin, GraduationCap, Briefcase } from "lucide-react"

interface ProfileModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91 9876543210",
    location: "Mumbai, Maharashtra",
    education: "B.Tech Computer Science",
    experience: "Fresher",
  })

  const handleSave = () => {
    // In a real app, this would save to a database
    console.log("[v0] Profile saved:", profile)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Your Profile
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="name" className="text-xs">
                  Full Name
                </Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="h-8"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="email" className="text-xs">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-2 top-2 h-3 w-3 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="h-8 pl-7"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="phone" className="text-xs">
                  Phone
                </Label>
                <div className="relative">
                  <Phone className="absolute left-2 top-2 h-3 w-3 text-muted-foreground" />
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="h-8 pl-7"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="location" className="text-xs">
                  Location
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-2 top-2 h-3 w-3 text-muted-foreground" />
                  <Input
                    id="location"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    className="h-8 pl-7"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Academic & Professional</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="education" className="text-xs">
                  Education
                </Label>
                <div className="relative">
                  <GraduationCap className="absolute left-2 top-2 h-3 w-3 text-muted-foreground" />
                  <Input
                    id="education"
                    value={profile.education}
                    onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                    className="h-8 pl-7"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="experience" className="text-xs">
                  Experience Level
                </Label>
                <div className="relative">
                  <Briefcase className="absolute left-2 top-2 h-3 w-3 text-muted-foreground" />
                  <Input
                    id="experience"
                    value={profile.experience}
                    onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                    className="h-8 pl-7"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2 pt-2">
            <Button onClick={handleSave} className="flex-1 h-9">
              Save Changes
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1 h-9 bg-transparent">
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
