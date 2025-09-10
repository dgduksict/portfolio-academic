"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

const teamMembers = [
  {
    name: "Dr. Batbayar Munkhjargal",
    role: "Laboratory Director",
    specialization: "Materials Science & Engineering",
    image: "/professional-academic-researcher-portrait-laborato.jpg",
  },
  {
    name: "Dr. Oyunbileg Tseren",
    role: "Senior Research Scientist",
    specialization: "Nanotechnology & Catalysis",
    image: "/female-academic-researcher-scientist-portrait-labo.jpg",
  },
  {
    name: "Dr. Ganbold Altangerel",
    role: "Research Scientist",
    specialization: "Composite Materials",
    image: "/male-academic-researcher-scientist-portrait-materi.jpg",
  },
  {
    name: "Dr. Sarantuya Dorj",
    role: "Postdoctoral Researcher",
    specialization: "Smart Materials",
    image: "/young-female-researcher-scientist-portrait-smart-m.jpg",
  },
]

export function TeamPreview() {
  const { t } = useLanguage()

  return (
    <section className="py-16 bg-card dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-card-foreground dark:text-slate-100 mb-4">
            {t("team.title")}
          </h2>
          <p className="text-lg text-muted-foreground dark:text-slate-300 max-w-3xl mx-auto">{t("team.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-shadow bg-background dark:bg-slate-800 dark:border-slate-700"
            >
              <CardContent className="p-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg text-foreground dark:text-slate-100 mb-1">{member.name}</h3>
                <p className="text-accent dark:text-amber-400 font-medium mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground dark:text-slate-300">{member.specialization}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600">
            <Link href="/team">{t("team.cta")}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
