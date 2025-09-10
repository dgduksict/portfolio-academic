"use client"

import { HeroSection } from "@/components/hero-section"
import { ResearchHighlights } from "@/components/research-highlights"
import { TeamPreview } from "@/components/team-preview"
import { StatsSection } from "@/components/stats-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ResearchHighlights />
      <StatsSection />
      <TeamPreview />
      <Footer />
    </main>
  )
}
