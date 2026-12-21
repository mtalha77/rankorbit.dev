/**
 * schema.org builders. Every page references the same Organization and
 * WebSite nodes by @id, so Google and AI systems see one consistent entity.
 *
 * Rules
 * - Mark up only what is visible on the page or verifiably true.
 * - No self-published AggregateRating or Review markup (not eligible for
 *   rich results and a manual-action risk).
 * - FAQPage only where every answer is rendered in the HTML.
 */
import { BRAND, SCHEMA_IDS, SITE_URL, absoluteUrl } from "@/lib/seo/site";

type Json = Record<string, unknown>;

export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SCHEMA_IDS.organization,
    name: BRAND.name,
    alternateName: [...BRAND.alternateNames],
    url: SITE_URL,
    logo: BRAND.logo,
    description: BRAND.description,
    email: BRAND.email,
    telephone: BRAND.telephone,
    sameAs: [...BRAND.sameAs],
    knowsAbout: [...BRAND.knowsAbout],
    areaServed: { "@type": "Country", name: "United States" },
    foundingDate: BRAND.foundingYear,
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: BRAND.minEmployees },
    founder: BRAND.founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.jobTitle,
      sameAs: [...f.sameAs],
    })),
    parentOrganization: {
      "@type": "Organization",
      name: BRAND.parent.name,
      legalName: BRAND.parent.legalName,
      url: BRAND.parent.url,
      sameAs: [...BRAND.parent.sameAs],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: BRAND.parent.credential.name,
        identifier: BRAND.parent.credential.certificateNumber,
        url: BRAND.parent.credential.verifyUrl,
        recognizedBy: { "@type": "Organization", name: BRAND.parent.credential.certificationBody },
      },
    },
  };
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SCHEMA_IDS.website,
    url: SITE_URL,
    name: BRAND.name,
    inLanguage: "en-US",
    publisher: { "@id": SCHEMA_IDS.organization },
  };
}

/** A typed web page (AboutPage, ContactPage, CollectionPage, WebPage) tied to the site and the organization. */
export function webPageSchema(input: {
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": input.type,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    inLanguage: "en-US",
    isPartOf: { "@id": SCHEMA_IDS.website },
    about: { "@id": SCHEMA_IDS.organization },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType ?? input.name,
    url: absoluteUrl(input.path),
    provider: { "@id": SCHEMA_IDS.organization },
    areaServed: { "@type": "Country", name: "United States" },
  };
}

export function articleSchema(input: {
  path: string;
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified: string;
  /** Named author shown on the page. Falls back to the organization. */
  author?: { name: string; url?: string; image?: string };
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    ...(input.image ? { image: [absoluteUrl(input.image)] } : {}),
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: input.author
      ? {
          "@type": "Person",
          name: input.author.name,
          ...(input.author.url ? { url: input.author.url, sameAs: [input.author.url] } : {}),
          ...(input.author.image ? { image: absoluteUrl(input.author.image) } : {}),
          worksFor: { "@id": SCHEMA_IDS.organization },
        }
      : { "@id": SCHEMA_IDS.organization },
    publisher: { "@id": SCHEMA_IDS.organization },
    inLanguage: "en-US",
  };
}

/** A project case study page: an Article about the work, naming the client and the categories. */
export function caseStudySchema(input: {
  path: string;
  headline: string;
  description: string;
  image?: string;
  client: string;
  clientUrl?: string;
  keywords?: string[];
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    ...(input.image ? { image: [input.image.startsWith("http") ? input.image : absoluteUrl(input.image)] } : {}),
    about: {
      "@type": "Organization",
      name: input.client,
      ...(input.clientUrl ? { url: input.clientUrl } : {}),
    },
    ...(input.keywords?.length ? { keywords: input.keywords.join(", ") } : {}),
    author: { "@id": SCHEMA_IDS.organization },
    publisher: { "@id": SCHEMA_IDS.organization },
    isPartOf: { "@id": SCHEMA_IDS.website },
    inLanguage: "en-US",
  };
}

/** An ordered list of pages, such as the case studies on /projects or a service page's "Our work". */
export function itemListSchema(name: string, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
