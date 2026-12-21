import { DedicatedBenefits } from "@/components/DedicatedTeam/DedicatedBenefits";
import { DedicatedCaseStudies } from "@/components/DedicatedTeam/DedicatedCaseStudies";
import { DedicatedComparisons } from "@/components/DedicatedTeam/DedicatedComparisons";
import { DedicatedEngagementModels } from "@/components/DedicatedTeam/DedicatedEngagementModels";
import { DedicatedFaqs } from "@/components/DedicatedTeam/DedicatedFaqs";
import { DedicatedHero } from "@/components/DedicatedTeam/DedicatedHero";
import { DedicatedIndustries } from "@/components/DedicatedTeam/DedicatedIndustries";
import { DedicatedPricing } from "@/components/DedicatedTeam/DedicatedPricing";
import { DedicatedProcess } from "@/components/DedicatedTeam/DedicatedProcess";
import { DedicatedQuickAnswer } from "@/components/DedicatedTeam/DedicatedQuickAnswer";
import { DedicatedRelated } from "@/components/DedicatedTeam/DedicatedRelated";
import { DedicatedServices } from "@/components/DedicatedTeam/DedicatedServices";
import { DedicatedTeamStructure } from "@/components/DedicatedTeam/DedicatedTeamStructure";
import { DedicatedTechnologies } from "@/components/DedicatedTeam/DedicatedTechnologies";
import { DedicatedWhatIs } from "@/components/DedicatedTeam/DedicatedWhatIs";
import { DedicatedWhenToHire } from "@/components/DedicatedTeam/DedicatedWhenToHire";
import { DedicatedWhyUs } from "@/components/DedicatedTeam/DedicatedWhyUs";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { OurWork } from "@/components/OurWork/OurWork";
import { Footer } from "@/components/Footer/Footer";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { TrustedCompanies } from "@/components/TrustedCompanies/TrustedCompanies";

/**
 * Dedicated page — section animations live inside each block
 * (staggered card reveals). Light wraps for non-card sections.
 */
export function DedicatedDevelopmentTeamView() {
  return (
    <>
      <DedicatedHero />
      <ScrollReveal>
        <TrustedCompanies />
      </ScrollReveal>
      <DedicatedQuickAnswer />
      <DedicatedWhatIs />
      <DedicatedWhenToHire />
      <DedicatedBenefits />
      <DedicatedServices />
      <DedicatedTechnologies />
      <DedicatedIndustries />
      <DedicatedTeamStructure />
      <DedicatedProcess />
      <DedicatedEngagementModels />
      <ScrollReveal>
        <DedicatedComparisons />
      </ScrollReveal>
      <DedicatedPricing />
      <DedicatedCaseStudies />
      <OurWork path="/dedicated-development-team" />
      <ScrollReveal>
        <Testimonials hideBadge pageAligned />
      </ScrollReveal>
      <DedicatedWhyUs />
      <ScrollReveal>
        <DedicatedFaqs />
      </ScrollReveal>
      <DedicatedRelated />
      <ScrollReveal>
        <FinalCTA />
      </ScrollReveal>
      <Footer />
    </>
  );
}
