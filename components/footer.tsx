"use client"

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-primary text-primary-foreground dark:bg-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">AMRL</h3>
            <p className="text-sm opacity-90 mb-4">{t("footer.description")}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("footer.quicklinks")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/research" className="hover:text-secondary dark:hover:text-amber-400 transition-colors">
                  {t("nav.research")}
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-secondary dark:hover:text-amber-400 transition-colors">
                  {t("nav.publications")}
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-secondary dark:hover:text-amber-400 transition-colors">
                  {t("nav.team")}
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-secondary dark:hover:text-amber-400 transition-colors">
                  {t("nav.facilities")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Research Focus</h4>
            <ul className="space-y-2 text-sm">
              <li>{t("research.nano.title")}</li>
              <li>{t("research.sustainable.title")}</li>
              <li>{t("research.mining.title")}</li>
              <li>Green Technology</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("footer.contact.title")}</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{t("footer.contact.address")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>{t("footer.contact.phone")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>{t("footer.contact.email")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 dark:border-slate-700 mt-8 pt-8 text-center text-sm opacity-80">
          <p>
            &copy; 2024 Advanced Materials Research Laboratory, National University of Mongolia. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  )
}
