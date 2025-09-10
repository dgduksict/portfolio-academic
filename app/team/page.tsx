"use client"

import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Linkedin, ExternalLink } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function TeamPage() {
  const { t } = useLanguage()

  const teamMembers = [
    {
      name: "Dr. Batbayar Munkhjargal",
      position: "Laboratory Director",
      education: "Ph.D. in Materials Science, MIT",
      specialization: "Nanomaterials, Quantum Dots",
      email: "b.munkhjargal@num.edu.mn",
      image: "/professional-mongolian-scientist-portrait.jpg",
    },
    {
      name: "Dr. Oyunbileg Tseren",
      position: "Senior Research Scientist",
      education: "Ph.D. in Chemistry, University of Tokyo",
      specialization: "Polymer Science, Biomaterials",
      email: "o.tseren@num.edu.mn",
      image: "/professional-female-scientist.png",
    },
    {
      name: "Dr. Ganbold Altangerel",
      position: "Research Scientist",
      education: "Ph.D. in Physics, Seoul National University",
      specialization: "Semiconductor Materials, Solar Cells",
      email: "g.altangerel@num.edu.mn",
      image: "/professional-male-physicist-portrait.jpg",
    },
    {
      name: "Enkhjargal Batbayar",
      position: "Graduate Research Assistant",
      education: "M.S. in Materials Engineering, NUM",
      specialization: "Composite Materials, Testing",
      email: "e.batbayar@student.num.edu.mn",
      image: "/young-graduate-student-scientist.jpg",
    },
    {
      name: "Munkhzul Otgonbayar",
      position: "Graduate Research Assistant",
      education: "M.S. in Chemistry, NUM",
      specialization: "Surface Chemistry, Catalysis",
      email: "m.otgonbayar@student.num.edu.mn",
      image: "/young-female-chemistry-student.jpg",
    },
    {
      name: "Tsolmon Ganbaatar",
      position: "Laboratory Technician",
      education: "B.S. in Applied Physics, NUM",
      specialization: "Equipment Maintenance, Sample Preparation",
      email: "t.ganbaatar@num.edu.mn",
      image: "/laboratory-technician-portrait.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">{t("team.title")}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t("team.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{member.name}</h3>
                  <Badge variant="secondary" className="mb-3">
                    {member.position}
                  </Badge>

                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <p>
                      <strong>Education:</strong> {member.education}
                    </p>
                    <p>
                      <strong>Specialization:</strong> {member.specialization}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span className="text-xs">Email</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                    >
                      <Linkedin className="h-4 w-4" />
                      <span className="text-xs">LinkedIn</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span className="text-xs">Profile</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Research Groups Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">{t("team.groups.title")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Nanomaterials Group</h3>
                  <p className="text-muted-foreground mb-4">
                    Focused on synthesis and characterization of nanoscale materials for advanced applications.
                  </p>
                  <div className="space-y-1 text-sm">
                    <p>
                      <strong>Lead:</strong> Dr. Batbayar Munkhjargal
                    </p>
                    <p>
                      <strong>Members:</strong> 3 researchers, 2 students
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Biomaterials Group</h3>
                  <p className="text-muted-foreground mb-4">
                    Developing biocompatible materials for medical and biotechnology applications.
                  </p>
                  <div className="space-y-1 text-sm">
                    <p>
                      <strong>Lead:</strong> Dr. Oyunbileg Tseren
                    </p>
                    <p>
                      <strong>Members:</strong> 2 researchers, 3 students
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Energy Materials Group</h3>
                  <p className="text-muted-foreground mb-4">
                    Research on materials for renewable energy applications and energy storage.
                  </p>
                  <div className="space-y-1 text-sm">
                    <p>
                      <strong>Lead:</strong> Dr. Ganbold Altangerel
                    </p>
                    <p>
                      <strong>Members:</strong> 2 researchers, 2 students
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
