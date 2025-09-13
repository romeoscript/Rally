"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { type Locale } from "@/lib/i18n";

export function LanguageSelector() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages: { code: Locale; label: string }[] = [
    { code: "en", label: "ENG" },
    { code: "fr", label: "FRA" },
    // { code: "ar", label: "AR" },
    // { code: "am", label: "AM" },
  ];

  const handleLanguageChange = (code: Locale) => {
    setLocale(code);
    setIsOpen(false);
  };

  const currentLanguage = languages.find((lang) => lang.code === locale)?.label || "ENG";

  return (
    <div className="relative">
      <Button
        variant="ghost"
        className="text-gray-300 hover:text-white hover:bg-gray-800/50 font-plex flex items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Globe className="w-4 h-4 mr-2" />
        {currentLanguage}
      </Button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-32 bg-gray-900 border border-gray-800 rounded-md shadow-lg z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white font-plex text-sm"
              onClick={() => handleLanguageChange(lang.code)}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}