"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground dark:from-slate-800 dark:to-slate-900">
      <div className="absolute inset-0 bg-black/60 dark:bg-black/70"></div>
      <div
        className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('/modern-university-laboratory-with-researchers-work.jpg')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance text-white drop-shadow-lg">
            {t("hero.title")}
          </h1>
          <p className="text-xl md:text-2xl mb-2 text-balance font-semibold text-white drop-shadow-md">
            {t("hero.subtitle")}
          </p>
          <p className="text-lg md:text-xl mb-8 text-balance text-white/90 drop-shadow-md">{t("hero.description")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/research">{t("hero.cta.research")}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link href="/contact">{t("hero.cta.contact")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
