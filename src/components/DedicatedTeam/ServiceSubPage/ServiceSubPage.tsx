"use client";

import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { ServiceContentProvider } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import type { ServiceSubPageContent } from "@/components/DedicatedTeam/ServiceSubPage/types";
import { SubCaseStudies } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubCaseStudies";
import { SubEngagement } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubEngagement";
import { SubFaqs } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubFaqs";
import { SubFeatures } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubFeatures";
import { SubHero } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubHero";
import { SubIndustries } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubIndustries";
import { SubPricing } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubPricing";
import { SubProcess } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubProcess";
import { SubQuickAnswer } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubQuickAnswer";
import { SubRelated } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubRelated";
import { SubTechnologies } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubTechnologies";
import { SubWhatIs } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubWhatIs";
import { SubWhyService } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubWhyService";
import { SubWhyUs } from "@/components/DedicatedTeam/ServiceSubPage/sections/SubWhyUs";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { OurWork } from "@/components/OurWork/OurWork";
import { Footer } from "@/components/Footer/Footer";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { TrustedCompanies } from "@/components/TrustedCompanies/TrustedCompanies";

type ServiceSubPageProps = {
  content: ServiceSubPageContent;
  /** Route path; shows the "Our work" case study links for that service. */
  workPath?: string;
};

/**
 * Shared Dedicated-style template for all service subpages.
 * Only `content` changes per route.
 */
export function ServiceSubPage({ content, workPath }: ServiceSubPageProps) {
  return (
    <ServiceContentProvider content={content}>
      <SubHero />
      <ScrollReveal>
        <TrustedCompanies />
      </ScrollReveal>
      <SubQuickAnswer />
      <SubWhatIs />
      <SubWhyService />
      <SubFeatures />
      <SubTechnologies />
      <SubProcess />
      <SubIndustries />
      <SubEngagement />
      <SubPricing />
      <SubCaseStudies />
      {workPath ? <OurWork path={workPath} /> : null}
      <ScrollReveal>
        <Testimonials hideBadge pageAligned />
      </ScrollReveal>
      <SubWhyUs />
      <ScrollReveal>
        <SubFaqs />
      </ScrollReveal>
      <SubRelated />
      <ScrollReveal>
        <FinalCTA />
      </ScrollReveal>
      <Footer />
    </ServiceContentProvider>
  );
}
