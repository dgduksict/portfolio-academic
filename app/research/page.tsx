"use client"

import { useLanguage } from "@/contexts/language-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Users, ExternalLink, FileText } from "lucide-react"

export default function ResearchPage() {
  const { t } = useLanguage()

  const researchProjects = [
    {
      id: 1,
      title: {
        en: "Advanced Materials for Renewable Energy Storage",
        mn: "Сэргээгдэх эрчим хүчний хадгалалтын дэвшилтэт материал",
      },
      description: {
        en: "Development of novel nanomaterials for high-efficiency battery systems and supercapacitors with enhanced energy density and cycle life.",
        mn: "Өндөр үр ашигтай батерей систем болон супер конденсаторуудад зориулсан шинэ нано материалын хөгжүүлэлт.",
      },
      status: {
        en: "Active",
        mn: "Идэвхтэй",
      },
      duration: "2023-2026",
      funding: "$450,000",
      team: ["Dr. Batbayar", "Dr. Oyunaa", "M. Erdene"],
      tags: ["Nanotechnology", "Energy Storage", "Materials Science"],
      publications: 8,
      image: "/advanced-battery-materials-laboratory-research.jpg",
    },
    {
      id: 2,
      title: {
        en: "Quantum Computing Applications in Cryptography",
        mn: "Криптографид квант тооцооллын хэрэглээ",
      },
      description: {
        en: "Research on quantum algorithms for secure communication protocols and post-quantum cryptographic systems resistant to quantum attacks.",
        mn: "Аюулгүй харилцааны протокол болон квант довтолгооноос хамгаалагдсан пост-квант криптографийн системийн квант алгоритмын судалгаа.",
      },
      status: {
        en: "Active",
        mn: "Идэвхтэй",
      },
      duration: "2024-2027",
      funding: "$320,000",
      team: ["Dr. Munkh-Erdene", "Dr. Sarantuya", "B. Tsolmon"],
      tags: ["Quantum Computing", "Cryptography", "Information Security"],
      publications: 5,
      image: "/quantum-computing-laboratory-setup.jpg",
    },
    {
      id: 3,
      title: {
        en: "Biomedical Imaging with AI Enhancement",
        mn: "Хиймэл оюун ухаанаар сайжруулсан биоанагаахын дүрслэл",
      },
      description: {
        en: "Development of machine learning algorithms for medical image analysis, focusing on early disease detection and diagnostic accuracy improvement.",
        mn: "Өвчний эрт илрүүлэлт болон оношлогооны нарийвчлалыг сайжруулахад чиглэсэн анагаахын дүрслэлийн шинжилгээнд зориулсан машин сургалтын алгоритм боловсруулах.",
      },
      status: {
        en: "Completed",
        mn: "Дууссан",
      },
      duration: "2022-2024",
      funding: "$280,000",
      team: ["Dr. Altantsetseg", "Dr. Ganbaatar", "S. Nominerdene"],
      tags: ["Artificial Intelligence", "Medical Imaging", "Machine Learning"],
      publications: 12,
      image: "/medical-imaging-ai-analysis-laboratory.jpg",
    },
    {
      id: 4,
      title: {
        en: "Sustainable Water Purification Technologies",
        mn: "Тогтвортой усны цэвэршүүлэх технологи",
      },
      description: {
        en: "Innovation in membrane technology and photocatalytic processes for efficient removal of contaminants from water sources in rural Mongolia.",
        mn: "Монголын хөдөөгийн усны эх үүсвэрээс бохирдуулагчийг үр дүнтэй арилгахад зориулсан мембран технологи болон фотокаталитик процессын шинэчлэл.",
      },
      status: {
        en: "Active",
        mn: "Идэвхтэй",
      },
      duration: "2023-2025",
      funding: "$180,000",
      team: ["Dr. Tsogbadrakh", "M. Khaliun", "B. Munkhjargal"],
      tags: ["Environmental Science", "Water Treatment", "Sustainability"],
      publications: 6,
      image: "/water-purification-laboratory-equipment.jpg",
    },
    {
      id: 5,
      title: {
        en: "Smart Agriculture IoT Systems",
        mn: "Ухаалаг хөдөө аж ахуйн IoT систем",
      },
      description: {
        en: "Development of Internet of Things (IoT) solutions for precision agriculture, including soil monitoring, crop health assessment, and automated irrigation systems.",
        mn: "Хөрсний мониторинг, ургацын эрүүл мэндийн үнэлгээ, автомат усалгааны системийг багтаасан нарийвчлалтай хөдөө аж ахуйд зориулсан IoT шийдлүүдийн хөгжүүлэлт.",
      },
      status: {
        en: "Planning",
        mn: "Төлөвлөж байна",
      },
      duration: "2025-2028",
      funding: "$220,000",
      team: ["Dr. Enkhbayar", "Dr. Oyunbileg"],
      tags: ["IoT", "Agriculture", "Sensors", "Automation"],
      publications: 2,
      image: "/smart-agriculture-iot-sensors-field.jpg",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
      case "идэвхтэй":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "completed":
      case "дууссан":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "planning":
      case "төлөвлөж байна":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="bg-primary text-primary-foreground py-16 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{t("research.title")}</h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">{t("research.subtitle")}</p>
          </div>
        </div>
      </div>

      {/* Research Projects */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-8">
          {researchProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title.en}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <CardHeader className="p-0 mb-4">
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="text-xl font-bold text-balance">{project.title.en}</CardTitle>
                      <Badge className={getStatusColor(project.status.en)}>{project.status.en}</Badge>
                    </div>
                    <CardDescription className="text-base">{project.description.en}</CardDescription>
                  </CardHeader>

                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>{project.duration}</span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="h-4 w-4 mr-2" />
                        <span>
                          {project.team.length} {t("research.teamMembers")}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="font-medium mr-2">{t("research.funding")}:</span>
                        <span>{project.funding}</span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <FileText className="h-4 w-4 mr-2" />
                        <span>
                          {project.publications} {t("research.publications")}
                        </span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">{t("research.team")}:</p>
                      <p className="text-sm text-muted-foreground">{project.team.join(", ")}</p>
                    </div>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        {t("research.viewDetails")}
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        {t("research.publications")}
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Research Statistics */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <Card className="text-center p-6">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">{t("research.activeProjects")}</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-primary mb-2">$2.5M</div>
              <div className="text-sm text-muted-foreground">{t("research.totalFunding")}</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-primary mb-2">85+</div>
              <div className="text-sm text-muted-foreground">{t("research.publications")}</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-primary mb-2">12</div>
              <div className="text-sm text-muted-foreground">{t("research.collaborations")}</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
