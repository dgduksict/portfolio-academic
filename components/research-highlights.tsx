"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

export function ResearchHighlights() {
  const { t } = useLanguage()

  const researchAreas = [
    {
      titleKey: "research.nano.title",
      descriptionKey: "research.nano.description",
      image: "/nanomaterials-research-laboratory-equipment-micros.jpg",
      tags: ["Nanotechnology", "Energy Storage", "Catalysis"],
      publications: 23,
    },
    {
      titleKey: "research.sustainable.title",
      descriptionKey: "research.sustainable.description",
      image: "/sustainable-composite-materials-testing-laboratory.jpg",
      tags: ["Sustainability", "Composites", "Green Technology"],
      publications: 18,
    },
    {
      titleKey: "research.mining.title",
      descriptionKey: "research.mining.description",
      image: "/smart-materials-shape-memory-alloys-laboratory-tes.jpg",
      tags: ["Smart Materials", "Mining", "Technology"],
      publications: 15,
    },
  ]

  return (
    <section className="py-16 bg-background dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-slate-100 mb-4">
            {t("research.title")}
          </h2>
          <p className="text-lg text-muted-foreground dark:text-slate-300 max-w-3xl mx-auto">
            {t("research.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchAreas.map((area, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-lg transition-shadow dark:bg-slate-900 dark:border-slate-700"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={area.image || "/placeholder.svg"}
                  alt={t(area.titleKey)}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-card-foreground dark:text-slate-100">{t(area.titleKey)}</CardTitle>
                <CardDescription className="dark:text-slate-300">{t(area.descriptionKey)}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {area.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="dark:bg-slate-700 dark:text-slate-200">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground dark:text-slate-400">
                    {area.publications} {t("stats.publications")}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700 bg-transparent"
                  >
                    <Link href="/research">Learn More</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
