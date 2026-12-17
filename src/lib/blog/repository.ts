import { ObjectId, type WithId, type Document } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { slugify } from "@/lib/blog/slug";
import type { Blog, BlogInput, BlogListItem, BlogStatus } from "@/lib/blog/types";

type BlogDoc = {
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  content: string;
  category: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  status: BlogStatus;
  /** Former slugs of this post; requests to them 301-redirect to the current slug. */
  previousSlugs?: string[];
  createdAt: Date;
  updatedAt: Date;
};

function toIso(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function mapBlog(doc: WithId<Document>): Blog {
  return {
    id: doc._id.toString(),
    title: String(doc.title ?? ""),
    slug: String(doc.slug ?? ""),
    excerpt: String(doc.excerpt ?? ""),
    coverImage: String(doc.coverImage ?? ""),
    content: String(doc.content ?? ""),
    category: String(doc.category ?? ""),
    tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
    seoTitle: String(doc.seoTitle ?? ""),
    seoDescription: String(doc.seoDescription ?? ""),
    status: doc.status === "published" ? "published" : "draft",
    createdAt: toIso(doc.createdAt as Date),
    updatedAt: toIso(doc.updatedAt as Date),
  };
}

function mapListItem(blog: Blog): BlogListItem {
  const { content: _content, ...rest } = blog;
  return rest;
}

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  const db = await getDb();
  const root = slugify(base) || "post";
  let candidate = root;
  let i = 2;

  while (true) {
    // A slug that once belonged to another post stays reserved for its redirect.
    const existing = await db.collection("blogs").findOne({
      $or: [{ slug: candidate }, { previousSlugs: candidate }],
      ...(excludeId ? { _id: { $ne: new ObjectId(excludeId) } } : {}),
    });
    if (!existing) return candidate;
    candidate = `${root}-${i}`;
    i += 1;
  }
}

export async function listBlogs(options?: {
  status?: BlogStatus | "all";
}): Promise<BlogListItem[]> {
  const db = await getDb();
  const filter =
    options?.status && options.status !== "all"
      ? { status: options.status }
      : {};

  const docs = await db
    .collection("blogs")
    .find(filter)
    .project({ content: 0 })
    .sort({ updatedAt: -1 })
    .toArray();

  return docs.map((doc) => mapListItem(mapBlog(doc as WithId<Document>)));
}

export async function listPublishedBlogs(): Promise<BlogListItem[]> {
  return listBlogs({ status: "published" });
}

export async function getBlogById(id: string): Promise<Blog | null> {
  if (!ObjectId.isValid(id)) return null;
  const db = await getDb();
  const doc = await db.collection("blogs").findOne({ _id: new ObjectId(id) });
  return doc ? mapBlog(doc) : null;
}

export async function getBlogBySlug(
  slug: string,
  options?: { publishedOnly?: boolean },
): Promise<Blog | null> {
  const db = await getDb();
  const doc = await db.collection("blogs").findOne({
    slug,
    ...(options?.publishedOnly ? { status: "published" } : {}),
  });
  return doc ? mapBlog(doc) : null;
}

/** Current slug of a published post that used to live at `oldSlug`, if any. */
export async function getCurrentSlugForPreviousSlug(oldSlug: string): Promise<string | null> {
  const db = await getDb();
  const doc = await db
    .collection("blogs")
    .findOne({ previousSlugs: oldSlug, status: "published" }, { projection: { slug: 1 } });
  return doc && typeof doc.slug === "string" ? doc.slug : null;
}

export async function createBlog(input: BlogInput): Promise<Blog> {
  const db = await getDb();
  const now = new Date();
  const slug = await uniqueSlug(input.slug?.trim() || input.title);

  const doc: BlogDoc = {
    title: input.title.trim(),
    slug,
    excerpt: input.excerpt.trim(),
    coverImage: input.coverImage.trim(),
    content: input.content,
    category: input.category.trim(),
    tags: input.tags.map((tag) => tag.trim()).filter(Boolean),
    seoTitle: input.seoTitle.trim() || input.title.trim(),
    seoDescription: input.seoDescription.trim() || input.excerpt.trim(),
    status: input.status,
    createdAt: now,
    updatedAt: now,
  };

  const result = await db.collection("blogs").insertOne(doc);
  return mapBlog({ _id: result.insertedId, ...doc });
}

export async function updateBlog(
  id: string,
  input: BlogInput,
): Promise<Blog | null> {
  if (!ObjectId.isValid(id)) return null;
  const db = await getDb();
  const slug = await uniqueSlug(input.slug?.trim() || input.title, id);
  const now = new Date();

  // Changing the URL of a post that has been live must not break old links.
  const current = await db
    .collection("blogs")
    .findOne({ _id: new ObjectId(id) }, { projection: { slug: 1, status: 1 } });
  const keepOldSlug =
    current && current.status === "published" && typeof current.slug === "string" && current.slug !== slug;

  const result = await db.collection("blogs").findOneAndUpdate(
    { _id: new ObjectId(id) },
    {
      ...(keepOldSlug ? { $addToSet: { previousSlugs: current.slug } } : {}),
      $set: {
        title: input.title.trim(),
        slug,
        excerpt: input.excerpt.trim(),
        coverImage: input.coverImage.trim(),
        content: input.content,
        category: input.category.trim(),
        tags: input.tags.map((tag) => tag.trim()).filter(Boolean),
        seoTitle: input.seoTitle.trim() || input.title.trim(),
        seoDescription: input.seoDescription.trim() || input.excerpt.trim(),
        status: input.status,
        updatedAt: now,
      },
    },
    { returnDocument: "after" },
  );

  return result ? mapBlog(result) : null;
}

export async function deleteBlog(id: string): Promise<boolean> {
  if (!ObjectId.isValid(id)) return false;
  const db = await getDb();
  const result = await db.collection("blogs").deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount === 1;
}

export async function setBlogStatus(
  id: string,
  status: BlogStatus,
): Promise<Blog | null> {
  if (!ObjectId.isValid(id)) return null;
  const db = await getDb();
  const result = await db.collection("blogs").findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { status, updatedAt: new Date() } },
    { returnDocument: "after" },
  );
  return result ? mapBlog(result) : null;
}
