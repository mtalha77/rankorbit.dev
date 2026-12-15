import { ORGANIZATION } from "@/lib/organization";
import { TESTIMONIALS } from "@/lib/testimonials";

const organizationProvider = {
  "@type": "Organization" as const,
  name: ORGANIZATION.name,
  url: ORGANIZATION.url,
  logo: ORGANIZATION.logo,
  email: ORGANIZATION.email,
  telephone: ORGANIZATION.telephone,
  sameAs: [...ORGANIZATION.sameAs],
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Solution Experts",
  description:
    "Get reliable digital solutions, web development, branding, and growth-focused services designed to help businesses scale faster. Contact Us Today.",
  serviceType: "Digital Solutions",
  provider: organizationProvider,
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: ORGANIZATION.name,
  url: ORGANIZATION.url,
  logo: ORGANIZATION.logo,
  telephone: ORGANIZATION.telephoneDisplay,
  email: ORGANIZATION.email,
  description: "Digital Solution Experts",
  sameAs: [...ORGANIZATION.sameAs],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: String(TESTIMONIALS.length),
  },
  review: TESTIMONIALS.map((t) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: t.name,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: String(t.rating),
      bestRating: "5",
    },
    reviewBody: t.quote,
  })),
};

export const homePageSchemas = [serviceSchema, localBusinessSchema] as const;
