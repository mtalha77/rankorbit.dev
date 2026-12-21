import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { OurWork } from "@/components/OurWork/OurWork";
import { Footer } from "@/components/Footer/Footer";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { TrustedCompanies } from "@/components/TrustedCompanies/TrustedCompanies";
import { MvpBenefits } from "@/components/MvpDevelopment/sections/MvpBenefits";
import { MvpCaseStudies } from "@/components/MvpDevelopment/sections/MvpCaseStudies";
import { MvpComparison } from "@/components/MvpDevelopment/sections/MvpComparison";
import { MvpFaqs } from "@/components/MvpDevelopment/sections/MvpFaqs";
import { MvpHero } from "@/components/MvpDevelopment/sections/MvpHero";
import { MvpIndustries } from "@/components/MvpDevelopment/sections/MvpIndustries";
import { MvpPricing } from "@/components/MvpDevelopment/sections/MvpPricing";
import { MvpProcess } from "@/components/MvpDevelopment/sections/MvpProcess";
import { MvpQuickAnswer } from "@/components/MvpDevelopment/sections/MvpQuickAnswer";
import { MvpRelated } from "@/components/MvpDevelopment/sections/MvpRelated";
import { MvpServices } from "@/components/MvpDevelopment/sections/MvpServices";
import { MvpTechnologies } from "@/components/MvpDevelopment/sections/MvpTechnologies";
import { MvpWhatIs } from "@/components/MvpDevelopment/sections/MvpWhatIs";
import { MvpWhyFirst } from "@/components/MvpDevelopment/sections/MvpWhyFirst";
import { MvpWhyUs } from "@/components/MvpDevelopment/sections/MvpWhyUs";

/**
 * MVP page — mirrors Dedicated layout/UI for shared sections.
 * MVP-only sections kept; Dedicated-only sections omitted.
 */
export function MvpPage() {
  return (
    <>
      <MvpHero />
      <ScrollReveal>
        <TrustedCompanies />
      </ScrollReveal>
      <MvpQuickAnswer />
      <MvpWhatIs />
      <MvpWhyFirst />
      <MvpBenefits />
      <MvpServices />
      <MvpProcess />
      <MvpTechnologies />
      <MvpIndustries />
      <MvpComparison />
      <MvpPricing />
      <MvpCaseStudies />
      <OurWork path="/mvp-development" />
      <ScrollReveal>
        <Testimonials hideBadge pageAligned />
      </ScrollReveal>
      <MvpWhyUs />
      <ScrollReveal>
        <MvpFaqs />
      </ScrollReveal>
      <MvpRelated />
      <ScrollReveal>
        <FinalCTA />
      </ScrollReveal>
      <Footer />
    </>
  );
}
