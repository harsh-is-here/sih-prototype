"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Type, Contrast, Volume2, Languages } from "lucide-react"

export function AccessibilityControls() {
  const [fontSize, setFontSize] = useState("normal")
  const [highContrast, setHighContrast] = useState(false)
  const [showControls, setShowControls] = useState(false)

  const adjustFontSize = (size: "small" | "normal" | "large") => {
    setFontSize(size)
    const root = document.documentElement
    switch (size) {
      case "small":
        root.style.fontSize = "14px"
        break
      case "large":
        root.style.fontSize = "18px"
        break
      default:
        root.style.fontSize = "16px"
    }
  }

  const toggleHighContrast = () => {
    setHighContrast(!highContrast)
    document.documentElement.classList.toggle("high-contrast", !highContrast)
  }

  if (!showControls) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowControls(true)}
        className="fixed top-4 right-4 z-50 bg-background/80 backdrop-blur-sm"
        aria-label="Open accessibility controls"
      >
        <Type className="h-4 w-4" />
      </Button>
    )
  }

  return (
    <Card className="fixed top-4 right-4 z-50 w-64 bg-background/95 backdrop-blur-sm">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm">{"Accessibility"}</h3>
          <Button variant="ghost" size="sm" onClick={() => setShowControls(false)} className="h-6 w-6 p-0">
            ×
          </Button>
        </div>

        {/* Font Size Controls */}
        <div>
          <label className="text-xs font-medium text-muted-foreground">{"Text Size"}</label>
          <div className="flex gap-1 mt-1">
            <Button
              variant={fontSize === "small" ? "default" : "outline"}
              size="sm"
              onClick={() => adjustFontSize("small")}
              className="text-xs px-2 py-1 h-auto"
            >
              {"A"}
            </Button>
            <Button
              variant={fontSize === "normal" ? "default" : "outline"}
              size="sm"
              onClick={() => adjustFontSize("normal")}
              className="text-sm px-2 py-1 h-auto"
            >
              {"A"}
            </Button>
            <Button
              variant={fontSize === "large" ? "default" : "outline"}
              size="sm"
              onClick={() => adjustFontSize("large")}
              className="text-base px-2 py-1 h-auto"
            >
              {"A"}
            </Button>
          </div>
        </div>

        {/* High Contrast Toggle */}
        <div>
          <Button
            variant={highContrast ? "default" : "outline"}
            size="sm"
            onClick={toggleHighContrast}
            className="w-full justify-start gap-2"
          >
            <Contrast className="h-4 w-4" />
            {"High Contrast"}
          </Button>
        </div>

        {/* Language Selection */}
        <div>
          <Button variant="outline" size="sm" className="w-full justify-start gap-2 bg-transparent">
            <Languages className="h-4 w-4" />
            {"हिंदी / English"}
          </Button>
        </div>

        {/* Voice Support */}
        <div>
          <Button variant="outline" size="sm" className="w-full justify-start gap-2 bg-transparent">
            <Volume2 className="h-4 w-4" />
            {"Voice Guide"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
