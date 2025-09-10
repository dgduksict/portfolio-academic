"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

export function StatsSection() {
  const { t } = useLanguage()

  const stats = [
    {
      number: "150+",
      labelKey: "stats.publications",
      description: "Peer-reviewed articles in top-tier journals",
    },
    {
      number: "25+",
      labelKey: "stats.projects",
      description: "Ongoing research initiatives and collaborations",
    },
    {
      number: "12",
      labelKey: "stats.researchers",
      description: "Dedicated scientists and graduate students",
    },
    {
      number: "8",
      labelKey: "stats.years",
      description: "Established research laboratory since 2016",
    },
  ]

  return (
    <section className="py-16 bg-primary text-primary-foreground dark:bg-slate-800 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Research Impact</h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Our commitment to excellence is reflected in our research output and collaborative partnerships.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="bg-white/95 dark:bg-slate-900 border-primary-foreground/20 dark:border-slate-600 text-center shadow-lg"
            >
              <CardContent className="p-6">
                <div className="text-4xl md:text-5xl font-bold text-primary dark:text-amber-400 mb-2">
                  {stat.number}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-primary dark:text-slate-100">{t(stat.labelKey)}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
