"use client";

import { BannerSection } from "@/components/BannerSection/BannerSection";

export function ModelsContactBanner() {
  return (
    <BannerSection
      heading="Not sure which model fits?"
      body="Tell us what you are building and where you are with it. We will recommend the model that suits your stage, including when that means a smaller engagement than you came for."
      ctaLabel="Book a discovery call"
      ctaHref="/contact"
    />
  );
}
