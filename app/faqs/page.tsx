"use client"

import Link from "next/link"
import Image from "next/image"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"
import { LanguageSelector } from "@/components/language-selector"
import { useLanguage } from "@/contexts/language-context"
import { Key } from "react"

// Utility function to format translated strings with placeholders
function formatTranslatedString(template: string, values: { [key: string]: string | number }) {
  return template.replace(/{(\w+)}/g, (_, key) => values[key]?.toString() || '')
}

export default function FAQPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="p-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Image
            src="/rt-logo.svg"
            alt={t.landing.faqs.rallyPointLogo}
            width={36}
            height={36}
            className="relative z-10"
            priority
          />
          <div className="text-white font-bold text-2xl">{t.landing.faqs.rallyPoint}</div>
        </Link>
        <span className="border-[#FA9B51] text-[#FA9B51] border-2  p-1">
        <LanguageSelector />

        </span>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {t.landing.faqs.title}
          </h1>
          <p className="text-gray-400 text-lg">{t.landing.faqs.subtitle}</p>
        </div>

        <div className="space-y-8">
          {/* General Questions */}
          <Card className="bg-black  border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                <div className="w-2 h-8 bg-[#FA9B51] rounded-full mr-3"></div>
                {t.landing.faqs.generalQuestions.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="what-is-rpt" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.generalQuestions.whatIsRPT.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.generalQuestions.whatIsRPT.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="what-is-rally" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.generalQuestions.whatIsRally.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.generalQuestions.whatIsRally.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="who-can-participate" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.generalQuestions.whoCanParticipate.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.generalQuestions.whoCanParticipate.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="is-investment" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.generalQuestions.isInvestment.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.generalQuestions.isInvestment.answer}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Token Sale and Contribution */}
          <Card className="bg-black  border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                <div className="w-2 h-8 bg-[#FA9B51] rounded-full mr-3"></div>
                {t.landing.faqs.tokenSaleAndContribution.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="tokens-sold" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.tokenSaleAndContribution.tokensSold.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.tokenSaleAndContribution.tokensSold.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="token-prices" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.tokenSaleAndContribution.tokenPrices.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    <div className="space-y-2">
                      {formatTranslatedString(t.landing.faqs.tokenSaleAndContribution.tokenPrices.answer, {
                        price1: t.landing.faqs.tokenSaleAndContribution.tokenPrices.price1,
                        price2: t.landing.faqs.tokenSaleAndContribution.tokenPrices.price2,
                        price3: t.landing.faqs.tokenSaleAndContribution.tokenPrices.price3,
                      }).split('\n').map((line, index) => (
                        <div key={index}>{line}</div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="contribution-limits" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.tokenSaleAndContribution.contributionLimits.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {formatTranslatedString(t.landing.faqs.tokenSaleAndContribution.contributionLimits.answer, {
                      minContribution: t.landing.faqs.tokenSaleAndContribution.contributionLimits.minContribution,
                      maxContribution: t.landing.faqs.tokenSaleAndContribution.contributionLimits.maxContribution,
                    })}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="kyc-required" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.tokenSaleAndContribution.kycRequired.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.tokenSaleAndContribution.kycRequired.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="wallet-options" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.tokenSaleAndContribution.walletOptions.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.tokenSaleAndContribution.walletOptions.answer}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* After I Buy RPT */}
          <Card className="bg-black  border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                <div className="w-2 h-8 bg-[#FA9B51] rounded-full mr-3"></div>
                {t.landing.faqs.afterBuyRPT.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="token-distribution" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.afterBuyRPT.tokenDistribution.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.afterBuyRPT.tokenDistribution.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="trading-tokens" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.afterBuyRPT.tradingTokens.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.afterBuyRPT.tradingTokens.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="holding-benefits" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.afterBuyRPT.holdingBenefits.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    <div className="space-y-2">
                      {formatTranslatedString(t.landing.faqs.afterBuyRPT.holdingBenefits.answer, {
                        bonusPercentage: t.landing.faqs.afterBuyRPT.holdingBenefits.bonusPercentage,
                        feeWaiverPeriod: t.landing.faqs.afterBuyRPT.holdingBenefits.feeWaiverPeriod,
                      }).split('\n').map((line, index) => (
                        <div key={index} className={line.startsWith('-') ? 'ml-4' : ''}>
                          {line.startsWith('-') ? <span className="inline-block w-2 h-2 rounded-full bg-gray-300 mr-2"></span> : null}
                          {line.startsWith('-') ? line.slice(2) : line}
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Referral and Bonus Programmes */}
          <Card className="bg-black  border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                <div className="w-2 h-8 bg-[#FA9B51] rounded-full mr-3"></div>
                {t.landing.faqs.referralAndBonus.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="referral-programme" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.referralAndBonus.referralProgramme.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.referralAndBonus.referralProgramme.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="referral-earnings" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.referralAndBonus.referralEarnings.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {formatTranslatedString(t.landing.faqs.referralAndBonus.referralEarnings.answer, {
                      minReward: t.landing.faqs.referralAndBonus.referralEarnings.minReward,
                      maxReward: t.landing.faqs.referralAndBonus.referralEarnings.maxReward,
                    })}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="hold-bonus" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.referralAndBonus.holdBonus.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {formatTranslatedString(t.landing.faqs.referralAndBonus.holdBonus.answer, {
                      bonusRange: t.landing.faqs.referralAndBonus.holdBonus.bonusRange,
                    })}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Platform Utility and Use Cases */}
          <Card className="bg-black  border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                <div className="w-2 h-8 bg-[#FA9B51] rounded-full mr-3"></div>
                {t.landing.faqs.platformUtility.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="rpt-required" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.platformUtility.rptRequired.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.platformUtility.rptRequired.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="rpt-uses" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.platformUtility.rptUses.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    <ul className="list-disc list-inside space-y-1">
                      {t.landing.faqs.platformUtility.rptUses.answer.split('\n').map((item: string | any[], index: Key | null | undefined) => (
                        <li key={index}>{item.slice(2)}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Compliance and Legal */}
          <Card className="bg-black  border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                <div className="w-2 h-8 bg-[#FA9B51] rounded-full mr-3"></div>
                {t.landing.faqs.complianceAndLegal.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="compliance" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.complianceAndLegal.compliance.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.complianceAndLegal.compliance.answer}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="data-sharing" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.complianceAndLegal.dataSharing.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.complianceAndLegal.dataSharing.answer}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Post-Launch and Roadmap */}
          <Card className="bg-black  border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                <div className="w-2 h-8 bg-[#FA9B51] rounded-full mr-3"></div>
                {t.landing.faqs.postLaunchAndRoadmap.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="unsold-tokens" className="border-gray-700">
                  <AccordionTrigger className="text-white hover:text-[#FA9B51]">
                    {t.landing.faqs.postLaunchAndRoadmap.unsoldTokens.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300">
                    {t.landing.faqs.postLaunchAndRoadmap.unsoldTokens.answer}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

                 </div>
      </main>
    </div>
  )
}