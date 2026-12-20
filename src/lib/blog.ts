import { cacheLife, cacheTag } from "next/cache";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { blogPosts, type BlogPost } from "@/lib/db/schema";

export type PostSummary = Pick<
  BlogPost,
  "id" | "slug" | "title" | "excerpt" | "category" | "coverUrl" | "readMinutes" | "publishedAt"
>;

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
