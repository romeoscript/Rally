"use client"
import Image from "next/image"
import Link from "next/link"
import { Send, X, Linkedin, Instagram, Facebook, Youtube } from "lucide-react"
import { SiTelegram, SiX, SiYoutube, SiTiktok, SiInstagram, SiFacebook, SiWhatsapp, SiDiscord, SiLinkedin, SiBluesky, SiSubstack } from "react-icons/si"

import { useLanguage } from "@/contexts/language-context"
import { useState } from "react"

export function Footer() {
  const { t } = useLanguage()
  const [showLanguageModal, setShowLanguageModal] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<string>("")

  const handleWhitePaperClick = () => {
    window.open("/RPTwhitepaper.pdf", "_blank")
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) element.scrollIntoView({ behavior: "smooth" })
  }

  const handleDocumentClick = (documentType: string) => {
    setSelectedDocument(documentType)
    setShowLanguageModal(true)
  }

  const handleLanguageSelect = (language: "FR" | "EN") => {
    setShowLanguageModal(false)

    const documentUrls = {
      litepaper: {
        FR: "/docs/Litepaper de RallyPoint – Version Française.pdf",
        EN: "/docs/RallyPoint LitePaper.pdf",
      },
      tokenSale: {
        FR: "/docs/Structure de la Vente Publique de Tokens et de la Feuille de Route de Développement.pdf",
        EN: "/docs/RallyPoint - Public Token Sale Structure and Development Roadmap.pdf",
      },
      platformOverview: {
        FR: "docs/Litepaper Rally – Version Française.pdf",
        EN: "/docs/Rally Litepaper.pdf",
      },
      aboutRally: {
        FR: "/docs/Rally 2025 - This Time, It's Us.pdf",
        EN: "/docs/Rally 2025 - This Time, It's Us.pdf",
      },
      useOfFunds: {
        FR: "/docs/Utilisation des fonds - RPT.pdf",
        EN: "/docs/Use of Funds - RPT.pdf",
      },
    }

    const url = documentUrls[selectedDocument as keyof typeof documentUrls]?.[language]
    if (url) {
      window.open(url, "_blank")
    }
  }

  return (
    <div className="max-w-10xl mx-auto">
      <div className="flex flex-col items-center justify-center bg-black p-4 md:p-8 lg:p-12">
        {/* Badge above the box - CENTERED */}
        <div className="w-full flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 rounded-full text-sm px-3.5 py-1.5 bg-[#1A1A1A] text-[#FF9853] ring-1 ring-inset ring-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-[#FF9853]/60">
            {t.landing.footer.Badge}
          </span>
        </div>
        
        {/* Main content card - REDUCED SIZE */}
        <div className="relative flex w-full max-w-5xl flex-col items-center justify-center rounded-[2rem] bg-[#1A1A1A] p-4 md:flex-row md:p-8 lg:p-12">
          {/* Left side - Image */}
          <div className="flex-shrink-0 p-4 md:w-1/2 md:p-0">
            <Image
              src="/images/cuttedlogo.png"
              alt={t.landing.footer.companyName}
              width={500}
              height={500}
              className="h-auto w-full max-w-[400px] md:max-w-full"
            />
          </div>

          {/* Right side - Text and Buttons - CENTERED AND UPDATED TYPOGRAPHY */}
          <div className="flex flex-col items-center text-center md:w-1/2 md:pl-8 lg:pl-12">
            {/* Main headline - Use translation keys instead of hardcoded text */}
            <h1 className="text-xl md:text-3xl font-bold font-syne leading-tight mb-4 text-center">
              <span className="block text-white">{t.landing.footer.underserved}</span>
              <span className="block text-white">{t.landing.footer.underbanked}</span>
              <span className="block text-white">{t.landing.footer.overlooked}</span>
            </h1>
            
            {/* Supporting text - SYNE FONT, 20PX, CENTERED */}
            <p className="text-xl font-syne text-white/90 mb-5 leading-relaxed text-center">
              {t.landing.footer.backedBy}
            </p>
            
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
              <button
                className="rounded-full bg-white px-5 py-2.5 text-sm sm:text-base lg:text-lg font-binance-plex text-black transition-colors hover:bg-gray-200"
                onClick={() => (window.location.href = "/auth/sign-up")}
              >
                {t.landing.footer.participateNow}
              </button>
              <button
                className="rounded-full border border-white px-5 py-2.5 text-sm sm:text-base lg:text-lg font-binance-plex text-white transition-colors hover:bg-white hover:text-black"
                onClick={handleWhitePaperClick}
              >
                {t.landing.footer.readWhitepaper}
              </button>
            </div>
          </div>
        </div>

        {/* Footer section - IMPROVED FONTS AND ALIGNMENT */}
        <footer id="footer" className="mt-12 lg:mt-16 w-full max-w-5xl text-white">
          <div className="flex flex-col gap-8 md:flex-row md:gap-12 lg:gap-16 text-center md:text-left">
            
            {/* Company Info + Contact - IMPROVED TYPOGRAPHY */}
            <div className="flex-1 md:pl-4">
              <div className="text-base md:text-lg font-bold font-syne mb-4">{t.landing.footer.companyName}</div>
              <p className="text-sm md:text-base font-syne text-gray-300 leading-relaxed">
                {t.landing.footer.companyDescription}
              </p>
              <p className="text-sm md:text-base font-syne text-gray-300 leading-relaxed font-medium mb-4">
                {t.landing.footer.companyDescription2}
              </p>
              
              {/* Contact Us */}
              <a
                href="mailto:support@rallypointtoken.com"
                className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left"
              >
                {t.landing.footer.contactUs}
              </a>
            </div>

            {/* Resources - IMPROVED TYPOGRAPHY WITH BRAND HOVER */}
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-semibold font-syne mb-4">{t.landing.footer.resources}</h3>
              <div className="flex flex-col gap-2 mb-4">
                <button
                  onClick={() => handleDocumentClick("platformOverview")}
                  className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left"
                >
                  {t.landing.footer.platformOverview}
                </button>
                <button
                  onClick={() => handleDocumentClick("tokenSale")}
                  className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left"
                >
                  {t.landing.footer.tokenSaleRoadmap}
                </button>
                <button
                  onClick={() => handleDocumentClick("useOfFunds")}
                  className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left"
                >
                  {t.landing.footer.useOfFunds}
                </button>
                <button
                  onClick={() => handleDocumentClick("aboutRally")}
                  className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left"
                >
                  {t.landing.footer.aboutRally}
                </button>
                <button
                  onClick={() => handleDocumentClick("litepaper")}
                  className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left"
                >
                  {t.landing.footer.litepaper}
                </button>
                <Link
                  href="/faqs"
                  className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left"
                >
                  {t.landing.footer.faq}
                </Link>
                
                {/* Storytelling Contest link */}
                <a
                  href="https://rallypointtoken.com/storytelling-contest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left"
                >
                  {t.landing.footer.storytellingContest}
                </a>
              </div>
            </div>

            {/* Legal & Social - IMPROVED TYPOGRAPHY WITH BRAND HOVER */}
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-semibold font-syne mb-4">{t.landing.footer.legal}</h3>
              <div className="flex flex-col gap-2 mb-4">
                <Link href="/terms#privacy" className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left">
                  {t.landing.footer.privacyPolicy}
                </Link>
                <Link href="/terms#terms" className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left">
                  {t.landing.footer.terms}
                </Link>
                <Link href="/terms#token-sale" className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left">
                  {t.landing.footer.tokenSaleAgreement}
                </Link>
                <Link href="/terms#cookie-policy" className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left">
                  {t.landing.footer.cookiePolicy}
                </Link>
                <Link href="/terms#disclosure" className="text-sm md:text-base font-syne text-white hover:text-[#FF9853] transition-colors text-center md:text-left">
                  {t.landing.footer.riskDisclosure}
                </Link>
              </div>

              {/* Social Links - BRAND HOVER FOR ICONS WITH DROPDOWN MENUS */}
              <div>
                <h3 className="text-base md:text-lg font-semibold font-syne mb-4">{t.landing.footer.followUs}</h3>
                <div className="flex gap-3 justify-center md:justify-start">
                  <a 
                    href="https://twitter.com/Rallybt" 
                    target="_blank" 
                    rel="noopener noreferrer"                     
                    className="text-white hover:text-[#FF9853] transition-colors"
                  >
                    <SiX className="h-5 w-5" />
                    <span className="sr-only">Twitter</span>
                  </a>
                  
                  <div className="relative group">
                    <a 
                      href="https://t.me/RallyEnglish" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-white hover:text-[#FF9853] transition-colors"
                    >
                      <SiTelegram className="h-5 w-5" />
                      <span className="sr-only">Telegram</span>
                    </a>

                    {/* Hover menu */}
                    <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col bg-[#1A1A1A] rounded-lg shadow-lg p-2 min-w-max">
                      <a href="https://t.me/rallyexchange" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">Channel</a>
                      <a href="https://t.me/RallyEnglish" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">English</a>
                      <a href="https://t.me/RallyFrench" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">French</a>
                      <a href="https://t.me/RallySwahili" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">Swahili</a>
                      <a href="https://t.me/RallyAmharic" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">Amharic</a>
                      <a href="https://t.me/RallyPortuguese" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">Portuguese</a>
                      <a href="https://t.me/RallyArabic" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">Arabic</a>
                    </div>
                  </div>

                  <a href="https://www.tiktok.com/@rallyexchange" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#FF9853] transition-colors">
                    <SiTiktok className="h-5 w-5" />
                    <span className="sr-only">TikTok</span>
                  </a>
                   
                  <a
                    href="https://youtube.com/@rallyexchange"
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-white hover:text-[#FF9853] transition-colors"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.5 6.5a3.1 3.1 0 0 0-2.2-2.2C19.4 4 12 4 12 4s-7.4 0-9.3.3A3.1 3.1 0 0 0 .5 6.5C0 8.4 0 12 0 12s0 3.6.5 5.5a3.1 3.1 0 0 0 2.2 2.2C4.6 20 12 20 12 20s7.4 0 9.3-.3a3.1 3.1 0 0 0 2.2-2.2c.5-1.9.5-5.5.5-5.5s0-3.6-.5-5.5zM9.8 15.7V8.3l6.2 3.7-6.2 3.7z" />
                    </svg>
                    <span className="sr-only">YouTube</span>
                  </a>             
                  
                  <a
  href="https://www.whatsapp.com/channel/0029VbAz5qp72WTttsNwTF1a"
  target="_blank"
  rel="noopener noreferrer"
  className="text-white hover:text-[#FF9853] transition-colors"
>
  <SiWhatsapp className="h-5 w-5" />
  <span className="sr-only">WhatsApp</span>
</a>

		   <a
                    href="https://www.linkedin.com/company/rallyexchange/"
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-white hover:text-[#FF9853] transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                  </a>

                  <a href="https://discord.gg/e5b5Z2jcWw" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#FF9853] transition-colors">
                    <SiDiscord className="h-5 w-5" />
                    <span className="sr-only">Discord</span>
                  </a>
               
                  <div className="relative group">
                    <a 
                      href="http://facebook.com/rallyafrique" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-white hover:text-[#FF9853] transition-colors"
                    >
                      <Facebook className="h-5 w-5" />
                      <span className="sr-only">Facebook</span>
                    </a>

                    {/* Hover menu */}
                    <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col bg-[#1A1A1A] rounded-lg shadow-lg p-2 min-w-max">
                      <a href="https://www.facebook.com/rallybt" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">Global</a>
                      <a href="http://facebook.com/rallyafrique" target="_blank" rel="noopener noreferrer" className="text-xs font-syne text-white hover:text-[#FF9853] px-2 py-1">Francophone</a>
                    </div>
                  </div>

                  <a
                    href="https://www.instagram.com/rallybt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#FF9853] transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                    <span className="sr-only">Instagram</span>
                  </a>
                
                  <a href="https://bsky.app/profile/rallyexchange.bsky.social" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#FF9853] transition-colors">
                    <SiBluesky className="h-5 w-5" />
                    <span className="sr-only">Bluesky</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom section - CENTERED TYPOGRAPHY */}
          <div className="mt-6 lg:mt-8 pt-4 lg:pt-6 border-t border-gray-800 flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-xs font-syne text-gray-300">{`© ${new Date().getFullYear()} RallyPoint. All rights reserved.`}</div>
          </div>
        </footer>

        {showLanguageModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-[#1A1A1A] rounded-lg p-6 max-w-sm w-full mx-4">
              <h3 className="text-white font-syne text-base md:text-lg font-semibold mb-4 text-center">{t.landing.footer.chooseLanguage}</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => handleLanguageSelect("EN")}
                  className="flex-1 bg-white text-black py-2.5 px-4 rounded-lg text-sm font-binance-plex font-medium hover:bg-gray-200 transition-colors md:py-3 md:text-base"
                >
                  EN {t.landing.footer.english}
                </button>
                <button
                  onClick={() => handleLanguageSelect("FR")}
                  className="flex-1 bg-white text-black py-2.5 px-4 rounded-lg text-sm font-binance-plex font-medium hover:bg-gray-200 transition-colors md:py-3 md:text-base"
                >
                  FR {t.landing.footer.french}
                </button>
              </div>
              <button
                onClick={() => setShowLanguageModal(false)}
                className="w-full mt-4 text-sm font-syne text-gray-400 hover:text-white transition-colors"
              >
                {t.landing.footer.cancel}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}