"use client"

import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { getTranslation, type Locale } from "@/lib/i18n"

interface LanguageContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: any
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")
  const [translations, setTranslations] = useState(getTranslation("en"))

  useEffect(() => {
    // Load saved language from localStorage
    const savedLocale = localStorage.getItem("language") as Locale
    if (savedLocale && ["en", "fr", "ar", "am"].includes(savedLocale)) {
      setLocaleState(savedLocale)
      setTranslations(getTranslation(savedLocale))
      
      // Update HTML attributes
      document.documentElement.lang = savedLocale
      document.documentElement.dir = savedLocale === "ar" ? "rtl" : "ltr"
    }
  }, [])

  const setLocale = (newLocale: Locale) => {
    console.log("Setting locale to:", newLocale)
    setLocaleState(newLocale)
    setTranslations(getTranslation(newLocale))
    
    // Save to localStorage
    localStorage.setItem("language", newLocale)
    
    // Update HTML attributes
    document.documentElement.lang = newLocale
    document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr"
    
    console.log("Locale set successfully:", newLocale)
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: translations }}>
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
