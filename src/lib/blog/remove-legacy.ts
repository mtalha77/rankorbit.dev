import { getDb } from "@/lib/mongodb";

/** Old static studio posts that were auto-seeded before CMS-only blogs. */
const LEGACY_HARDCODED_SLUGS = [
  "dedicated-teams-vs-agencies",
  "react-specialists-or-full-stack",
  "after-the-mvp",
  "feature-ownership-beats-ticket-queues",
  "product-surfaces-that-stay-searchable",
  "what-we-ask-founders",
  "when-to-add-mobile-to-the-roadmap",
  "python-services-that-stay-boring",
  "node-apis-teams-can-extend",
] as const;

let cleaned = false;

/** One-time cleanup of previously seeded hardcoded blogs. */
export async function removeLegacyHardcodedBlogs(): Promise<void> {
  if (cleaned) return;
  cleaned = true;

  try {
    const db = await getDb();
    await db.collection("blogs").deleteMany({
      slug: { $in: [...LEGACY_HARDCODED_SLUGS] },
    });
  } catch {
    cleaned = false;
  }
}
