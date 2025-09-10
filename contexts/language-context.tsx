"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "mn"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.research": "Research",
    "nav.publications": "Publications",
    "nav.team": "Team",
    "nav.facilities": "Facilities",
    "nav.contact": "Contact",

    // Hero Section
    "hero.title": "Advanced Materials Research Laboratory",
    "hero.subtitle": "National University of Mongolia",
    "hero.description":
      "Leading research in advanced materials science, nanotechnology, and sustainable engineering solutions for Mongolia and beyond.",
    "hero.cta.research": "Explore Research",
    "hero.cta.contact": "Contact Us",

    // Research Highlights
    "research.title": "Research Highlights",
    "research.subtitle": "Discover our groundbreaking research projects and innovations",
    "research.nano.title": "Nanotechnology Applications",
    "research.nano.description":
      "Developing novel nanomaterials for energy storage, catalysis, and environmental remediation applications.",
    "research.sustainable.title": "Sustainable Materials",
    "research.sustainable.description":
      "Creating eco-friendly materials from local resources to support Mongolia's green transition.",
    "research.mining.title": "Mining Technology",
    "research.mining.description":
      "Advanced materials solutions for Mongolia's mining industry, focusing on efficiency and environmental impact.",

    // Stats
    "stats.publications": "Publications",
    "stats.projects": "Active Projects",
    "stats.researchers": "Researchers",
    "stats.years": "Years of Excellence",

    // Team Preview
    "team.title": "Our Research Team",
    "team.subtitle": "Meet the experts driving innovation in materials science",
    "team.cta": "View Full Team",

    // Footer
    "footer.description":
      "Advancing materials science research and education in Mongolia through innovation, collaboration, and excellence.",
    "footer.quicklinks": "Quick Links",
    "footer.contact.title": "Contact Information",
    "footer.contact.address": "National University of Mongolia, Ulaanbaatar",
    "footer.contact.phone": "+976 11 123456",
    "footer.contact.email": "amrl@num.edu.mn",
    "footer.rights": "All rights reserved.",

    // Contact Page Translations
    "contact.title": "Contact Us",
    "contact.subtitle":
      "Get in touch with our research team. We welcome collaborations, inquiries, and partnership opportunities.",
    "contact.address.title": "Address",
    "contact.phone.title": "Phone",
    "contact.email.title": "Email",
    "contact.hours.title": "Office Hours",
    "contact.form.title": "Send us a Message",
    "contact.form.firstName": "First Name",
    "contact.form.lastName": "Last Name",
    "contact.form.email": "Email Address",
    "contact.form.subject": "Subject",
    "contact.form.message": "Message",
    "contact.form.submit": "Send Message",

    // Team Page Translations
    "team.groups.title": "Research Groups",

    // Research Page Translations
    "research.teamMembers": "team members",
    "research.funding": "Funding",
    "research.publications": "Publications",
    "research.team": "Research Team",
    "research.viewDetails": "View Details",
    "research.activeProjects": "Active Projects",
    "research.totalFunding": "Total Funding",
    "research.collaborations": "International Collaborations",
  },
  mn: {
    // Navigation
    "nav.home": "Нүүр",
    "nav.research": "Судалгаа",
    "nav.publications": "Нийтлэлүүд",
    "nav.team": "Баг",
    "nav.facilities": "Тоног төхөөрөмж",
    "nav.contact": "Холбоо барих",

    // Hero Section
    "hero.title": "Дэвшилтэт материалын судалгааны лаборатори",
    "hero.subtitle": "Монгол Улсын Үндэсний Их Сургууль",
    "hero.description":
      "Монгол болон дэлхийн хэмжээнд дэвшилтэт материалын шинжлэх ухаан, нанотехнологи, тогтвортой инженерийн шийдлүүдийн тэргүүлэгч судалгаа.",
    "hero.cta.research": "Судалгааг үзэх",
    "hero.cta.contact": "Холбоо барих",

    // Research Highlights
    "research.title": "Судалгааны онцлох ажлууд",
    "research.subtitle": "Манай шинэлэг судалгааны төслүүд болон инновацийг олж мэдээрэй",
    "research.nano.title": "Нанотехнологийн хэрэглээ",
    "research.nano.description":
      "Эрчим хүчний хадгалалт, катализ, байгаль орчны нөхөн сэргээлтийн хэрэглээнд зориулсан шинэ наноматериал боловсруулах.",
    "research.sustainable.title": "Тогтвортой материал",
    "research.sustainable.description":
      "Монголын ногоон шилжилтийг дэмжихийн тулд орон нутгийн нөөцөөс байгаль орчинд ээлтэй материал бүтээх.",
    "research.mining.title": "Уул уурхайн технологи",
    "research.mining.description":
      "Үр ашиг болон байгаль орчинд үзүүлэх нөлөөлөлд анхаарал хандуулан Монголын уул уурхайн салбарт зориулсан дэвшилтэт материалын шийдэл.",

    // Stats
    "stats.publications": "Нийтлэлүүд",
    "stats.projects": "Идэвхтэй төслүүд",
    "stats.researchers": "Судлаачид",
    "stats.years": "Жилийн туршлага",

    // Team Preview
    "team.title": "Манай судалгааны баг",
    "team.subtitle": "Материалын шинжлэх ухаанд инновацийг удирдаж буй мэргэжилтнүүдтэй танилцаарай",
    "team.cta": "Бүх багийг үзэх",

    // Footer
    "footer.description":
      "Инноваци, хамтын ажиллагаа, шилдэг чанарын дагуу Монгол улсад материалын шинжлэх ухааны судалгаа, боловсролыг дэвшүүлэх.",
    "footer.quicklinks": "Хурдан холбоосууд",
    "footer.contact.title": "Холбоо барих мэдээлэл",
    "footer.contact.address": "Монгол Улсын Үндэсний Их Сургууль, Улаанбаатар",
    "footer.contact.phone": "+976 11 123456",
    "footer.contact.email": "amrl@num.edu.mn",
    "footer.rights": "Бүх эрх хуулиар хамгаалагдсан.",

    // Contact Page Translations in Mongolian
    "contact.title": "Холбоо барих",
    "contact.subtitle":
      "Манай судалгааны багтай холбогдоорой. Бид хамтын ажиллагаа, асуулт, түншлэлийн боломжуудыг хүлээн авна.",
    "contact.address.title": "Хаяг",
    "contact.phone.title": "Утас",
    "contact.email.title": "И-мэйл",
    "contact.hours.title": "Ажлын цаг",
    "contact.form.title": "Бидэнд мессеж илгээх",
    "contact.form.firstName": "Нэр",
    "contact.form.lastName": "Овог",
    "contact.form.email": "И-мэйл хаяг",
    "contact.form.subject": "Гарчиг",
    "contact.form.message": "Мессеж",
    "contact.form.submit": "Мессеж илгээх",

    // Team Page Translations in Mongolian
    "team.groups.title": "Судалгааны бүлгүүд",

    // Research Page Translations in Mongolian
    "research.teamMembers": "багийн гишүүд",
    "research.funding": "Санхүүжилт",
    "research.publications": "Нийтлэлүүд",
    "research.team": "Судалгааны баг",
    "research.viewDetails": "Дэлгэрэнгүй үзэх",
    "research.activeProjects": "Идэвхтэй төслүүд",
    "research.totalFunding": "Нийт санхүүжилт",
    "research.collaborations": "Олон улсын хамтын ажиллагаа",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("mn")

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language
    if (saved && (saved === "en" || saved === "mn")) {
      setLanguage(saved)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
