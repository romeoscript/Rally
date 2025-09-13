"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useLanguage } from "@/contexts/language-context"
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react"
import Link from "next/link"

export function FAQSection() {
  const { t } = useLanguage()
  const faqData = t.landing.faq.questions

  return (
    <div className="bg-black text-white py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Badge, Title, and Subtitle - Centered */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full text-sm px-3.5 py-1.5 bg-[#1A1A1A] text-[#FF9853] ring-1 ring-inset ring-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-[#FF9853]/60 mb-4 font-syne">
            {t.landing.faq.badge}
          </span>
          <h1 className="text-5xl font-bold font-syne mb-4">
            {t.landing.faq.title}
          </h1>
          <p className="text-xl text-gray-400 font-syne">
            {t.landing.faq.subtitle}
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="w-full mb-8"
        >
          {faqData.map((item: { 
            question: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; 
            answer: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined 
          }, index: number) => (
            <AccordionItem 
              key={`item-${index}`} 
              value={`item-${index}`} 
              className="border-b border-gray-800"
            >
              <AccordionTrigger className="flex justify-between items-center py-4 sm:py-5 md:py-6 text-left text-lg sm:text-xl lg:text-2xl font-semibold font-syne hover:no-underline hover:text-[#f28f4d] transition-colors duration-200">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 sm:pb-5 md:pb-6 pt-0 text-sm sm:text-base lg:text-lg text-gray-400 font-syne leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* More FAQ Button - Centered */}
        <div className="text-center">
          <Link
            href="/faqs"
            className="inline-block rounded-full text-lg sm:text-xl font-medium font-binance-plex
                     bg-white text-black px-6 sm:px-8 py-3 sm:py-4 shadow-md
                     hover:bg-[#FA9B51] hover:text-white 
                     transition-all duration-300 ease-in-out hover:scale-105"
          >
            {t.landing.faq.morefaq}
          </Link>
        </div>
      </div>
    </div>
  )
}
