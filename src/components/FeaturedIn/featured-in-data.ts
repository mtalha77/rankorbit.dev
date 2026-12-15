export type FeaturedCategory = "news" | "tech" | "digital";

export type FeaturedOutlet = {
  id: string;
  name: string;
  href: string;
  logoSrc: string;
  categories: readonly FeaturedCategory[];
};

export type FeaturedFilterId = "all" | FeaturedCategory;

export const FEATURED_FILTERS: readonly {
  id: FeaturedFilterId;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "news", label: "Recognized News Outlets" },
  { id: "tech", label: "Recognized Tech Publications" },
  { id: "digital", label: "Recognized Digital Publications" },
] as const;

/**
 * Rank Orbit press coverage — 35 live publication links from the
 * Press Coverage Highlights sheet (Nov 25, 2026 release).
 */
export const FEATURED_OUTLETS: readonly FeaturedOutlet[] = [
  // Recognized News Outlets (10)
  {
    id: "ap-news",
    name: "AP News",
    href: "https://apnews.com/press-release/ein-presswire-newsmatics/press-release-272b8e03dd0699eb5596ee7d6b7e4ec7",
    logoSrc: "/featured-in/ap-news.jpeg",
    categories: ["news"],
  },
  {
    id: "ktla-5",
    name: "KTLA 5",
    href: "https://ktla.com/business/press-releases/ein-presswire/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/ktla-5.jpeg",
    categories: ["news"],
  },
  {
    id: "pix11",
    name: "PIX11",
    href: "https://pix11.com/business/press-releases/ein-presswire/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/pix11.jpeg",
    categories: ["news"],
  },
  {
    id: "wgn-9",
    name: "WGN 9",
    href: "https://wgntv.com/business/press-releases/ein-presswire/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/wgn-9.jpeg",
    categories: ["news"],
  },
  {
    id: "kron-4",
    name: "KRON 4",
    href: "https://www.kron4.com/business/press-releases/ein-presswire/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/kron-4.jpeg",
    categories: ["news"],
  },
  {
    id: "detroit-free-press",
    name: "Detroit Free Press",
    href: "https://www.freep.com/press-release/story/277419/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model/",
    logoSrc: "/featured-in/detroit-free-press.jpeg",
    categories: ["news"],
  },
  {
    id: "arizona-republic",
    name: "The Arizona Republic",
    href: "https://www.azcentral.com/press-release/story/156948/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model/",
    logoSrc: "/featured-in/arizona-republic.jpeg",
    categories: ["news"],
  },
  {
    id: "milwaukee-journal-sentinel",
    name: "Milwaukee Journal Sentinel",
    href: "https://www.jsonline.com/press-release/story/274185/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model/",
    logoSrc: "/featured-in/milwaukee-journal-sentinel.jpeg",
    categories: ["news"],
  },
  {
    id: "the-tennessean",
    name: "The Tennessean",
    href: "https://www.tennessean.com/press-release/story/267541/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model/",
    logoSrc: "/featured-in/the-tennessean.jpeg",
    categories: ["news"],
  },
  {
    id: "indystar",
    name: "IndyStar",
    href: "https://www.indystar.com/press-release/story/156259/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model/",
    logoSrc: "/featured-in/indystar.jpeg",
    categories: ["news"],
  },

  // Recognized Tech Publications (15)
  {
    id: "technology-today",
    name: "Technology Today",
    href: "https://tech.einnews.com/pr_news/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/technology-today.jpeg",
    categories: ["tech"],
  },
  {
    id: "software-industry-today",
    name: "Software Industry Today",
    href: "https://software.einnews.com/pr_news/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/software-industry-today.jpeg",
    categories: ["tech"],
  },
  {
    id: "it-industry-today",
    name: "IT Industry Today",
    href: "https://it.einnews.com/pr_news/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/it-industry-today.jpeg",
    categories: ["tech"],
  },
  {
    id: "web-2-0-news-today",
    name: "Web 2.0 News Today",
    href: "https://web20.einnews.com/pr_news/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/web-2-0-news-today.jpeg",
    categories: ["tech"],
  },
  {
    id: "global-tech-times",
    name: "Global Tech Times",
    href: "https://www.globaltechtimes.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/global-tech-times.jpeg",
    categories: ["tech"],
  },
  {
    id: "global-tech-reporter",
    name: "Global Tech Reporter",
    href: "https://www.globaltechreporter.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/global-tech-reporter.jpeg",
    categories: ["tech"],
  },
  {
    id: "international-tech-times",
    name: "International Tech Times",
    href: "https://www.internationaltechtimes.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/international-tech-times.jpeg",
    categories: ["tech"],
  },
  {
    id: "american-tech-today",
    name: "American Tech Today",
    href: "https://www.americantechtoday.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/american-tech-today.jpeg",
    categories: ["tech"],
  },
  {
    id: "applied-technology-news",
    name: "Applied Technology News",
    href: "https://www.appliedtechnologynews.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/applied-technology-news.jpeg",
    categories: ["tech"],
  },
  {
    id: "sci-tech-news-network",
    name: "Sci-Tech News Network",
    href: "https://www.scitechnewsnetwork.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/sci-tech-news-network.jpeg",
    categories: ["tech"],
  },
  {
    id: "technology-press-releases",
    name: "Technology Press Releases",
    href: "http://www.technologypressreleases.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/technology-press-releases.jpeg",
    categories: ["tech"],
  },
  {
    id: "it-press-releases",
    name: "IT Press Releases",
    href: "http://www.itpressreleases.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/it-press-releases.jpeg",
    categories: ["tech"],
  },
  {
    id: "today-on-the-internet",
    name: "Today on the Internet",
    href: "http://www.todayontheinternet.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/today-on-the-internet.jpeg",
    categories: ["tech"],
  },
  {
    id: "technology-science-and-me",
    name: "Technology, Science, & Me!",
    href: "https://www.technologyscienceandme.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/technology-science-and-me.jpeg",
    categories: ["tech"],
  },
  {
    id: "california-stem-reporter",
    name: "The California STEM Reporter",
    href: "https://www.californiastemreporter.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/california-stem-reporter.jpeg",
    categories: ["tech"],
  },

  // Recognized Digital Publications (10)
  {
    id: "marketing-advertising-industry-today",
    name: "Marketing & Advertising Industry Today",
    href: "https://marketing.einnews.com/pr_news/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/marketing-advertising-industry-today.jpeg",
    categories: ["digital"],
  },
  {
    id: "media-industry-today",
    name: "Media Industry Today",
    href: "https://media.einnews.com/pr_news/959042284/rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/media-industry-today.jpeg",
    categories: ["digital"],
  },
  {
    id: "advertising-industry-review",
    name: "Advertising Industry Review",
    href: "https://www.advertisingindustryreview.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/advertising-industry-review.jpeg",
    categories: ["digital"],
  },
  {
    id: "advertising-today",
    name: "Advertising Today",
    href: "http://www.advertisingtoday.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/advertising-today.jpeg",
    categories: ["digital"],
  },
  {
    id: "world-advertising-report",
    name: "World Advertising Report",
    href: "https://www.worldadvertisingreport.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/world-advertising-report.jpeg",
    categories: ["digital"],
  },
  {
    id: "global-advertising-news",
    name: "Global Advertising News",
    href: "https://www.globaladvertisingnews.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/global-advertising-news.jpeg",
    categories: ["digital"],
  },
  {
    id: "the-marcom-journal",
    name: "The MarCom Journal",
    href: "https://www.themarcomjournal.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/the-marcom-journal.jpeg",
    categories: ["digital"],
  },
  {
    id: "marcom-america",
    name: "MarCom America",
    href: "https://www.marcomamerica.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/marcom-america.jpeg",
    categories: ["digital"],
  },
  {
    id: "the-marketing-communicator",
    name: "The Marketing Communicator",
    href: "https://www.themarketingcommunicator.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/the-marketing-communicator.jpeg",
    categories: ["digital"],
  },
  {
    id: "media-industry-observer",
    name: "Media Industry Observer",
    href: "https://www.mediaindustryobserver.com/article/959042284-rank-orbit-brings-marketing-software-development-and-ai-together-under-one-unified-business-growth-model",
    logoSrc: "/featured-in/media-industry-observer.jpeg",
    categories: ["digital"],
  },
] as const;

export const FEATURED_IN_BADGE = "Featured In";
export const FEATURED_IN_HEADING = "Featured In";
export const FEATURED_IN_DESCRIPTION =
  "We are featured in leading international publications covering technology and digital innovation.";

export function outletsForFilter(
  filter: FeaturedFilterId,
): readonly FeaturedOutlet[] {
  if (filter === "all") return FEATURED_OUTLETS;
  return FEATURED_OUTLETS.filter((outlet) =>
    outlet.categories.includes(filter),
  );
}
