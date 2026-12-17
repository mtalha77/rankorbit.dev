/**
 * Home page structured data: one Organization and one WebSite node.
 * Builders live in `@/lib/seo/schema`; this file only chooses what the
 * home page emits. The old LocalBusiness + self-published AggregateRating
 * markup was removed (not eligible for rich results, manual-action risk).
 */
import { organizationSchema, websiteSchema } from "@/lib/seo/schema";

export const homePageSchemas = [organizationSchema(), websiteSchema()] as const;
