"use client"

import { useState, useEffect, JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal } from "react"
import { FileText, Shield, Cookie, AlertTriangle, ScrollText, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { LanguageSelector } from "@/components/language-selector"
import { useLanguage } from "@/contexts/language-context"
import { Header } from "@/components/landing/header"

// Utility function to format translated strings with placeholders
function formatTranslatedString(template: string, values: { [key: string]: string | number }) {
  return template.replace(/{(\w+)}/g, (_, key) => values[key]?.toString() || '')
}

// Navigation sections with translation keys
const navigationSections = (t: any) => [
  { id: "terms", title: t.terms.navigation.terms, icon: FileText },
  { id: "privacy", title: t.terms.navigation.privacy, icon: Shield },
  { id: "cookies", title: t.terms.navigation.cookies, icon: Cookie },
  { id: "disclaimer", title: t.terms.navigation.disclaimer, icon: AlertTriangle },
  { id: "token-sale", title: t.terms.navigation.tokenSale, icon: ScrollText },
]

export default function TermsPage() {
  const { t } = useLanguage()
  const [activeSection, setActiveSection] = useState("terms")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Handle URL hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "")
      if (hash && navigationSections(t).find((section) => section.id === hash)) {
        setActiveSection(hash)
      }
    }

    handleHashChange()
    window.addEventListener("hashchange", handleHashChange)

    return () => {
      window.removeEventListener("hashchange", handleHashChange)
    }
  }, [t])

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId)
    setIsMobileMenuOpen(false)
    window.history.pushState(null, "", `#${sectionId}`)
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#FA9B51]/10 via-[#FA9B51]/5 to-transparent rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute top-1/3 right-1/3 w-[600px] h-[600px] bg-gradient-radial from-[#FA9B51]/8 via-yellow-500/5 to-transparent rounded-full blur-2xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Floating Particles */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-[#FA9B51]/20 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
          }}
        />
      ))}

      {/* Custom Header */}
     <Header />

      <div className="flex min-h-screen relative">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden md:block w-64 bg-black/50 backdrop-blur-sm border-r border-white/10 p-6 relative z-10">
          <div className="sticky top-6">
            <nav className="space-y-1">
              {navigationSections(t).map((section) => {
                const Icon = section.icon
                const isActive = activeSection === section.id

                return (
                  <button
                    key={section.id}
                    onClick={() => handleSectionChange(section.id)}
                    className={`w-full flex items-center space-x-3 p-3 text-left transition-all duration-200 rounded-lg ${
                      isActive
                        ? "text-[#FA9B51] bg-[#FA9B51]/10 border border-[#FA9B51]/30"
                        : "text-white/70 hover:text-white/90 hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{section.title}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Mobile Navigation Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
            <div className="absolute top-0 left-0 w-80 max-w-[85vw] h-full bg-black/90 backdrop-blur-sm border-r border-white/10 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-white">{t.terms.navigation.mobileMenuHeading}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <nav className="space-y-2">
                {navigationSections(t).map((section) => {
                  const Icon = section.icon
                  const isActive = activeSection === section.id

                  return (
                    <button
                      key={section.id}
                      onClick={() => handleSectionChange(section.id)}
                      className={`w-full flex items-center space-x-3 p-4 text-left transition-all duration-200 rounded-lg ${
                        isActive
                          ? "text-[#FA9B51] bg-[#FA9B51]/10 border border-[#FA9B51]/30"
                          : "text-white/70 hover:text-white/90 hover:bg-white/5"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{section.title}</span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 relative z-10">
          <div className="max-w-4xl">
            {activeSection === "terms" && (
              <div>
                <div className="mb-6 md:mb-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-2 md:p-3 rounded-xl bg-white/10 border border-white/20">
                      <FileText className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">{t.terms.termsSection.title}</h1>
                  </div>
                  <div className="h-px bg-gradient-to-r from-white/50 via-white/30 to-transparent" />
                </div>

                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <div className="p-4 md:p-8">
                    <div className="prose prose-invert max-w-none text-white/90 leading-relaxed">
                      <h2 className="text-xl font-semibold text-white mb-4">{t.terms.termsSection.subheading}</h2>
                      <p className="mb-4">
                        <strong>{t.terms.common.effectiveDateLabel}:</strong>{" "}
                        <span className="text-[#FA9B51]">{t.terms.common.effectiveDate}</span>
                      </p>

                      <p className="mb-6">{t.terms.termsSection.content.introduction}</p>
                      <p className="mb-6">{t.terms.termsSection.content.acceptance}</p>
                      <p className="mb-8">{t.terms.termsSection.content.rallyPointClarification}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.termsSection.content.eligibilityTitle}</h3>
                      <p className="mb-4">{t.terms.termsSection.content.eligibilityIntro}</p>
                      <ul className="list-disc pl-6 mb-6 space-y-2">
                        {t.terms.termsSection.content.eligibilityCriteria.map((item: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined, index: Key | null | undefined) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      <p className="mb-6">{t.terms.termsSection.content.ageRestriction}</p>
                      <p className="mb-6">
                        {formatTranslatedString(t.terms.termsSection.content.jurisdictionRestriction, {
                          restrictedJurisdictions: t.terms.common.restrictedJurisdictions,
                        })}
                      </p>
                      <p className="mb-6">{t.terms.termsSection.content.circumvention}</p>
                      <p className="mb-8">{t.terms.termsSection.content.complianceResponsibility}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.termsSection.content.prohibitedConductTitle}</h3>
                      <p className="mb-4">{t.terms.termsSection.content.prohibitedConductIntro}</p>
                      <ul className="list-disc pl-6 mb-6 space-y-2">
                        {t.terms.termsSection.content.prohibitedConductItems.map((item: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined, index: Key | null | undefined) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      <p className="mb-6">{t.terms.termsSection.content.violationConsequences}</p>

                      <p className="text-sm text-white/60 mt-8">[ Download the file]</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeSection === "privacy" && (
              <div>
                <div className="mb-6 md:mb-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-2 md:p-3 rounded-xl bg-white/10 border border-white/20">
                      <Shield className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">{t.terms.privacySection.title}</h1>
                  </div>
                  <div className="h-px bg-gradient-to-r from-white/50 via-white/30 to-transparent" />
                </div>

                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <div className="p-4 md:p-8">
                    <div className="prose prose-invert max-w-none text-white/90 leading-relaxed">
                      <h2 className="text-xl font-semibold text-white mb-4">{t.terms.privacySection.subheading}</h2>
                      <p className="mb-4">
                        <strong>{t.terms.common.effectiveDateLabel}:</strong>{" "}
                        <span className="text-[#FA9B51]">{t.terms.common.effectiveDate}</span>
                      </p>

                      <p className="mb-6">{t.terms.privacySection.content.introduction}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.privacySection.content.definitionsTitle}</h3>
                      <p className="mb-4">{t.terms.privacySection.content.personalDataDefinition}</p>
                      <p className="mb-6">{t.terms.privacySection.content.processingDefinition}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.privacySection.content.scopeTitle}</h3>
                      <p className="mb-6">{t.terms.privacySection.content.scopeContent}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.privacySection.content.dataControllerTitle}</h3>
                      <p className="mb-6">{t.terms.privacySection.content.dataControllerContent}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.privacySection.content.personalDataTitle}</h3>
                      <p className="mb-4">{t.terms.privacySection.content.personalDataIntro}</p>
                      <ul className="list-disc pl-6 mb-6 space-y-2">
                        {t.terms.privacySection.content.personalDataItems.map((item: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined, index: Key | null | undefined) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      <p className="mb-6">{t.terms.privacySection.content.noAdditionalData}</p>

                      <p className="text-sm text-white/60 mt-8">[ Download the file]</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeSection === "cookies" && (
              <div>
                <div className="mb-6 md:mb-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-2 md:p-3 rounded-xl bg-white/10 border border-white/20">
                      <Cookie className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">{t.terms.cookiesSection.title}</h1>
                  </div>
                  <div className="h-px bg-gradient-to-r from-white/50 via-white/30 to-transparent" />
                </div>

                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <div className="p-4 md:p-8">
                    <div className="prose prose-invert max-w-none text-white/90 leading-relaxed">
                      <h2 className="text-xl font-semibold text-white mb-4">{t.terms.cookiesSection.subheading}</h2>
                      <p className="mb-4">
                        <strong>{t.terms.common.effectiveDateLabel}:</strong>{" "}
                        <span className="text-[#FA9B51]">{t.terms.common.effectiveDate}</span>
                      </p>

                      <p className="mb-6">{t.terms.cookiesSection.content.introduction}</p>
                      <p className="mb-8">{t.terms.cookiesSection.content.privacyCommitment}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.cookiesSection.content.cookiesDefinitionTitle}</h3>
                      <p className="mb-8">{t.terms.cookiesSection.content.cookiesDefinition}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.cookiesSection.content.cookieTypesTitle}</h3>
                      <div className="overflow-x-auto mb-8">
                        <table className="w-full border-collapse border border-white/20 text-sm">
                          <thead>
                            <tr className="bg-white/5">
                              <th className="border border-white/20 p-3 text-left text-white font-semibold">
                                {t.terms.cookiesSection.content.cookieTable.headers.category}
                              </th>
                              <th className="border border-white/20 p-3 text-left text-white font-semibold">
                                {t.terms.cookiesSection.content.cookieTable.headers.purpose}
                              </th>
                              <th className="border border-white/20 p-3 text-left text-white font-semibold">
                                {t.terms.cookiesSection.content.cookieTable.headers.lifespan}
                              </th>
                              <th className="border border-white/20 p-3 text-left text-white font-semibold">
                                {t.terms.cookiesSection.content.cookieTable.headers.example}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {t.terms.cookiesSection.content.cookieTable.rows.map((row: { category: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; purpose: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; lifespan: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; example: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined }, index: Key | null | undefined) => (
                              <tr key={index} className={index % 2 === 1 ? "bg-white/5" : ""}>
                                <td className="border border-white/20 p-3">{row.category}</td>
                                <td className="border border-white/20 p-3">{row.purpose}</td>
                                <td className="border border-white/20 p-3">{row.lifespan}</td>
                                <td className="border border-white/20 p-3 font-mono">{row.example}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="mb-8 text-sm text-white/70">{t.terms.cookiesSection.content.tableUpdateNote}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.cookiesSection.content.fingerprintingTitle}</h3>
                      <p className="mb-4">{t.terms.cookiesSection.content.fingerprintingIntro}</p>
                      <ul className="list-disc pl-6 mb-6 space-y-2">
                        {t.terms.cookiesSection.content.fingerprintingItems.map((item: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined, index: Key | null | undefined) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      <p className="mb-8">{t.terms.cookiesSection.content.fingerprintingStorage}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.cookiesSection.content.consentTitle}</h3>
                      <p className="mb-4">{t.terms.cookiesSection.content.consentIntro}</p>
                      <ul className="list-disc pl-6 mb-6 space-y-2">
                        {t.terms.cookiesSection.content.consentItems.map((item: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined, index: Key | null | undefined) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      <p className="mb-6">{t.terms.cookiesSection.content.consentSettings}</p>
                      <p className="mb-8" dangerouslySetInnerHTML={{ __html: t.terms.cookiesSection.content.googleAnalyticsOptOut }} />
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeSection === "disclaimer" && (
              <div>
                <div className="mb-6 md:mb-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-2 md:p-3 rounded-xl bg-white/10 border border-white/20">
                      <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">{t.terms.disclaimerSection.title}</h1>
                  </div>
                  <div className="h-px bg-gradient-to-r from-white/50 via-white/30 to-transparent" />
                </div>

                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <div className="p-4 md:p-8">
                    <div className="prose prose-invert max-w-none text-white/90 leading-relaxed">
                      <h2 className="text-xl font-semibold text-white mb-4">{t.terms.disclaimerSection.subheading}</h2>
                      <p className="mb-4">
                        <strong>{t.terms.common.effectiveDateLabel}:</strong>{" "}
                        <span className="text-[#FA9B51]">{t.terms.common.effectiveDate}</span>
                      </p>

                      <p className="mb-8">{t.terms.disclaimerSection.content.introduction}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.disclaimerSection.content.utilityTokenTitle}</h3>
                      <p className="mb-8">{t.terms.disclaimerSection.content.utilityTokenContent}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.disclaimerSection.content.noFinancialAdviceTitle}</h3>
                      <p className="mb-8">{t.terms.disclaimerSection.content.noFinancialAdviceContent}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.disclaimerSection.content.restrictedJurisdictionsTitle}</h3>
                      <p className="mb-8">
                        {formatTranslatedString(t.terms.disclaimerSection.content.restrictedJurisdictionsContent, {
                          restrictedJurisdictions: t.terms.common.restrictedJurisdictions,
                        })}
                      </p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.disclaimerSection.content.noSolicitationTitle}</h3>
                      <p className="mb-8">{t.terms.disclaimerSection.content.noSolicitationContent}</p>

                      <p className="mb-6">{t.terms.disclaimerSection.content.readDocuments}</p>
                      <p className="mb-6">{t.terms.disclaimerSection.content.asIsContent}</p>
                      <p className="mb-6">{t.terms.disclaimerSection.content.noWarranties}</p>
                      <p className="mb-6">{t.terms.disclaimerSection.content.noLiability}</p>
                      <p className="mb-6">{t.terms.disclaimerSection.content.forwardLooking}</p>
                      <p className="mb-6">{t.terms.disclaimerSection.content.nonRefundable}</p>
                      <p className="mb-6">{t.terms.disclaimerSection.content.thirdPartyLinks}</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeSection === "token-sale" && (
              <div>
                <div className="mb-6 md:mb-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-2 md:p-3 rounded-xl bg-white/10 border border-white/20">
                      <ScrollText className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">{t.terms.tokenSaleSection.title}</h1>
                  </div>
                  <div className="h-px bg-gradient-to-r from-white/50 via-white/30 to-transparent" />
                </div>

                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <div className="p-4 md:p-8">
                    <div className="prose prose-invert max-w-none text-white/90 leading-relaxed">
                      <h2 className="text-xl font-semibold text-white mb-4">{t.terms.tokenSaleSection.subheading}</h2>
                      <p className="mb-4">
                        <strong>{t.terms.common.effectiveDateLabel}:</strong>{" "}
                        <span className="text-[#FA9B51]">{t.terms.common.effectiveDate}</span>
                      </p>

                      <p className="mb-6">{t.terms.tokenSaleSection.content.introduction}</p>
                      <p className="mb-8">{t.terms.tokenSaleSection.content.rolesClarification}</p>

                      <h3 className="text-lg font-semibold text-white mb-4">{t.terms.tokenSaleSection.content.tokenDescriptionTitle}</h3>
                      <p className="mb-6">{t.terms.tokenSaleSection.content.tokenDescriptionContent}</p>
                      <p className="mb-6">{t.terms.tokenSaleSection.content.utilityFramework}</p>
                      <p className="mb-8">
                        {formatTranslatedString(t.terms.tokenSaleSection.content.deliveryTimeline, {
                          deliveryPeriod: t.terms.tokenSaleSection.content.deliveryPeriod,
                        })}
                      </p>

                      <p className="text-sm text-white/60 mt-8">[ Download the file]</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            <div className="mt-6 md:mt-8">
              <p className="text-xs md:text-sm text-white/60">
                {formatTranslatedString(t.terms.common.lastUpdated, {
                  effectiveDate: t.terms.common.effectiveDate,
                })}
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Mouse Follow Effect - Hidden on Mobile */}
      <div
        className="hidden md:block fixed w-4 h-4 bg-[#FA9B51]/20 rounded-full pointer-events-none z-50 blur-sm transition-all duration-100 ease-out"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
        }}
      />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(120deg); }
          66% { transform: translateY(5px) rotate(240deg); }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  )
}