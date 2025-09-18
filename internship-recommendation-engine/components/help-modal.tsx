"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { HelpCircle, Phone, Mail, MessageCircle, ExternalLink } from "lucide-react"

interface HelpModalProps {
  isOpen: boolean
  onClose: () => void
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Help & Support
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">How to Use</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ol className="list-decimal list-inside space-y-2">
                <li>Fill out your profile information</li>
                <li>Select your skills and interests</li>
                <li>Choose your preferred location</li>
                <li>Get 3-5 personalized recommendations</li>
                <li>Apply directly to internships</li>
              </ol>
            </CardContent>
          </Card>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="recommendations">
              <AccordionTrigger className="text-sm">How are recommendations made?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Our AI engine matches your profile with internships based on:
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Skills compatibility (40%)</li>
                  <li>Education level match (25%)</li>
                  <li>Location preference (20%)</li>
                  <li>Sector interest (15%)</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="apply">
              <AccordionTrigger className="text-sm">How to apply for internships?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Click "Apply Now" on any recommended internship. You'll be redirected to the official PM Internship
                Scheme portal to complete your application.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="eligibility">
              <AccordionTrigger className="text-sm">Who is eligible?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Students and recent graduates from recognized institutions are eligible. Specific requirements vary by
                internship program.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="technical">
              <AccordionTrigger className="text-sm">Technical Issues?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Try refreshing the page or clearing your browser cache. If issues persist, contact our support team.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Contact Support</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>1800-XXX-XXXX (Toll Free)</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>support@pminternship.gov.in</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MessageCircle className="h-4 w-4 text-muted-foreground" />
                <span>Live Chat (9 AM - 6 PM)</span>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 h-9 bg-transparent" onClick={onClose}>
              <ExternalLink className="h-3 w-3 mr-2" />
              Visit Portal
            </Button>
            <Button className="flex-1 h-9" onClick={onClose}>
              Got it!
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
