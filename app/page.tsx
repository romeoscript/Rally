import { HeroSection } from "@/components/landing/hero-section";
import dynamic from "next/dynamic";

// Lazy load heavy components to improve initial page load
const AllocationSection = dynamic(() => import("@/components/landing/allocation").then(mod => ({ default: mod.default })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});

const CycleContent = dynamic(() => import("@/components/landing/cycleContent").then(mod => ({ default: mod.default })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});

const FAQSection = dynamic(() => import("@/components/landing/faq-section").then(mod => ({ default: mod.FAQSection })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});

const TeamSection = dynamic(() => import("@/components/landing/meet-our-team").then(mod => ({ default: mod.TeamSection })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});

const Footer = dynamic(() => import("@/components/landing/footer").then(mod => ({ default: mod.Footer })), {
  loading: () => <div className="h-32 bg-gray-900 animate-pulse" />,
});

const TokenSalePhases = dynamic(() => import("@/components/landing/token-sale-phase").then(mod => ({ default: mod.default })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});

const ExclusiveSection = dynamic(() => import("@/components/landing/exclusive-section").then(mod => ({ default: mod.ExclusiveSection })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});

const NewToCrypto = dynamic(() => import("@/components/landing/new-to-crypto").then(mod => ({ default: mod.default })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});

const WhyRPT = dynamic(() => import("@/components/landing/why-rpt").then(mod => ({ default: mod.default })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});

const Referral = dynamic(() => import("@/components/landing/Referral").then(mod => ({ default: mod.default })), {
  loading: () => <div className="h-96 bg-gray-900 animate-pulse rounded-lg" />,
});


export default function Home() {
  return (
  
    <div className="bg-black justify-center">
      <div id="hero-section">
        <HeroSection />
      </div>
      <div id="allocation-section">
        <AllocationSection />
      </div>
      <div id="cycle-content">
        <CycleContent />
      </div>
      <div id="why-rpt">
        <WhyRPT />
      </div>
      <div id="exclusive-section">
        <ExclusiveSection />
      </div>
      <div id="token-sale-phases">
        <TokenSalePhases />
      </div>
      <div id="Referral">
          <Referral />
           </div>
      <div id="new-to-crypto">
        <NewToCrypto />
      </div>
      <div id="cycle-content-2">
        <CycleContent />
      </div>
      <div id="team-section">
        <TeamSection />
      </div>
      <div id="faq-section">
        <FAQSection />
      </div>
      <div id="footer">
        <Footer />
      </div>
    </div>
  );
}
