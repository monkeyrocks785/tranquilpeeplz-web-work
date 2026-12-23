import { cacheLife, cacheTag } from "next/cache";
import { and, desc, eq, gt, lt } from "drizzle-orm";
import { db } from "@/lib/db";
import { blogPosts, type BlogPost } from "@/lib/db/schema";

export type PostSummary = Pick<
  BlogPost,
  "id" | "slug" | "title" | "excerpt" | "category" | "coverUrl" | "author" | "readMinutes" | "publishedAt"
>;

/** Posts per archive page — matches the reference (10 on /blog, rest on page 2). */
export const POSTS_PER_PAGE = 10;

/**
 * Published posts for the blog index / home preview.
 * Cached so it prererenders into the static shell; tagged for on-demand
 * revalidation when an admin publishes or edits a post.
 */
export async function getPublishedPosts(limit = 12): Promise<PostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("blog");

  try {
    const rows = await db
      .select({
        id: blogPosts.id,
        slug: blogPosts.slug,
        title: blogPosts.title,
        excerpt: blogPosts.excerpt,
        category: blogPosts.category,
        coverUrl: blogPosts.coverUrl,
        author: blogPosts.author,
        readMinutes: blogPosts.readMinutes,
        publishedAt: blogPosts.publishedAt,
      })
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.publishedAt))
      .limit(limit);

    return rows as PostSummary[];
  } catch {
    /* DB not reachable/seeded yet — render the section as empty. */
    return [];
  }
}

export interface ArchivePage {
  posts: PostSummary[];
  page: number;
  totalPages: number;
  total: number;
}

/** One page of the /blog archive (10 per page, newest first). */
export async function getPostsArchive(page: number): Promise<ArchivePage> {
  "use cache";
  cacheLife("hours");
  cacheTag("blog");

  try {
    const all = await db
      .select({
        id: blogPosts.id,
        slug: blogPosts.slug,
        title: blogPosts.title,
        excerpt: blogPosts.excerpt,
        category: blogPosts.category,
        coverUrl: blogPosts.coverUrl,
        author: blogPosts.author,
        readMinutes: blogPosts.readMinutes,
        publishedAt: blogPosts.publishedAt,
      })
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.publishedAt));

    const total = all.length;
    const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
    const start = (page - 1) * POSTS_PER_PAGE;

    return {
      posts: all.slice(start, start + POSTS_PER_PAGE) as PostSummary[],
      page,
      totalPages,
      total,
    };
  } catch {
    return { posts: [], page, totalPages: 1, total: 0 };
  }
}

export interface AdjacentPosts {
  newer: PostSummary | null;
  older: PostSummary | null;
}

/** Previous / next post links for the single-post footer navigation. */
export async function getAdjacentPosts(slug: string): Promise<AdjacentPosts> {
  "use cache";
  cacheLife("hours");
  cacheTag("blog", `post:${slug}`);

  try {
    const current = await getPostBySlug(slug);
    if (!current) return { newer: null, older: null };

    const published = current.publishedAt;

    // Astra's post-navigation: "Previous" = newer post, "Next" = older post.
    const newerRows = published
      ? await db
          .select()
          .from(blogPosts)
          .where(and(eq(blogPosts.published, true), gt(blogPosts.publishedAt, published)))
          .orderBy(blogPosts.publishedAt)
          .limit(1)
      : [];

    const olderRows = published
      ? await db
          .select()
          .from(blogPosts)
          .where(and(eq(blogPosts.published, true), lt(blogPosts.publishedAt, published)))
          .orderBy(desc(blogPosts.publishedAt))
          .limit(1)
      : [];

    return { newer: newerRows[0] ?? null, older: olderRows[0] ?? null };
  } catch {
    return { newer: null, older: null };
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("blog", `post:${slug}`);

  try {
    const rows = await db
      .select()
      .from(blogPosts)
      .where(and(eq(blogPosts.slug, slug), eq(blogPosts.published, true)))
      .limit(1);

    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function getAllSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("days");
  cacheTag("blog");

  try {
    const rows = await db
      .select({ slug: blogPosts.slug })
      .from(blogPosts)
      .where(eq(blogPosts.published, true));

    return rows.map((r) => r.slug);
  } catch {
    return [];
  }
}
