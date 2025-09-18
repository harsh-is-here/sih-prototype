"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Home, Search, User, HelpCircle } from "lucide-react"
import { ProfileModal } from "./profile-modal"
import { HelpModal } from "./help-modal"

interface MobileNavigationProps {
  currentView: "form" | "results"
  onNavigate: (view: "form" | "results") => void
}

export function MobileNavigation({ currentView, onNavigate }: MobileNavigationProps) {
  const [showProfile, setShowProfile] = useState(false)
  const [showHelp, setShowHelp] = useState(false)

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:hidden">
        <div className="flex items-center justify-around py-2 px-4">
          <Button
            variant={currentView === "form" ? "default" : "ghost"}
            size="sm"
            className="flex flex-col items-center gap-1 h-auto py-2 px-3"
            onClick={() => onNavigate("form")}
          >
            <Home className="h-4 w-4" />
            <span className="text-xs">{"Home"}</span>
          </Button>

          <Button
            variant={currentView === "results" ? "default" : "ghost"}
            size="sm"
            className="flex flex-col items-center gap-1 h-auto py-2 px-3"
            onClick={() => onNavigate("results")}
          >
            <Search className="h-4 w-4" />
            <span className="text-xs">{"Results"}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex flex-col items-center gap-1 h-auto py-2 px-3"
            onClick={() => setShowProfile(true)}
          >
            <User className="h-4 w-4" />
            <span className="text-xs">{"Profile"}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex flex-col items-center gap-1 h-auto py-2 px-3"
            onClick={() => setShowHelp(true)}
          >
            <HelpCircle className="h-4 w-4" />
            <span className="text-xs">{"Help"}</span>
          </Button>
        </div>
      </div>

      <ProfileModal isOpen={showProfile} onClose={() => setShowProfile(false)} />
      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </>
  )
}
