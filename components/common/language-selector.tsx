"use client";

import { useState } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import type { Locale } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const languages = [
  { code: "en" as Locale, name: "ENG", flag: "🇺🇸" },
  { code: "fr" as Locale, name: "FR", flag: "🇫🇷" },
  // { code: "ar" as Locale, name: "AR", flag: "🇸🇦" },
  // { code: "am" as Locale, name: "AM", flag: "🇪🇹" },
];

export function LanguageSelector() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const currentLanguage =
    languages.find((lang) => lang.code === locale) || languages[0];

  const handleLanguageChange = (newLocale: Locale) => {
    setLocale(newLocale);
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center space-x-1 px-2 py-1.5 md:px-3 md:py-2 bg-black/50 border-[#323232]/50 text-white hover:border-[#FA9B51]/50 hover:bg-[#FA9B51]/10 transition-all"
        >
          <Globe size={14} className="text-[#FA9B51] md:w-4 md:h-4" />
          <span className="text-xs md:text-sm font-medium font-plex">
            {currentLanguage.name}
          </span>
          <ChevronDown
            size={12}
            className={`transition-transform duration-200 md:w-3.5 md:h-3.5 ${isOpen ? "rotate-180" : ""}`}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-32 bg-[#000] border-[#323232]/50 text-white rounded-lg shadow-xl"
      >
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            className="flex items-center justify-between px-4 py-2 text-sm hover:bg-[#FA9B51]/20 hover:text-[#FA9B51] focus:bg-[#FA9B51]/20 focus:text-[#FA9B51] font-plex cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <span>{language.flag}</span>
              <span>{language.name}</span>
            </div>
            {locale === language.code && (
              <Check size={14} className="text-[#FA9B51]" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
