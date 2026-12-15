export type BlogStatus = "draft" | "published";

export type Blog = {
  id: string;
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
  createdAt: string;
  updatedAt: string;
};

export type BlogInput = {
  title: string;
  slug?: string;
  excerpt: string;
  coverImage: string;
  content: string;
  category: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  status: BlogStatus;
};

export type BlogListItem = Pick<
  Blog,
  | "id"
  | "title"
  | "slug"
  | "excerpt"
  | "coverImage"
  | "category"
  | "tags"
  | "status"
  | "createdAt"
  | "updatedAt"
  | "seoTitle"
  | "seoDescription"
>;
