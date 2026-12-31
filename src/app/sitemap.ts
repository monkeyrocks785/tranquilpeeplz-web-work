import type { MetadataRoute } from "next";
import { getAllJobSlugs } from "@/lib/jobs";
import { getAllSlugs } from "@/lib/blog";

/**
 * Production sitemap for tranquilpeeplz.com: static marketing routes +
 * DB-driven job detail pages and blog posts (open/published only).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://tranquilpeeplz.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about-us`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/for-employer`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/for-job-seeker`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/staffing-recruitment-agency`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/hiring-recruitment-agency`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/workforce-transformation`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/contact-us`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/post-a-job`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/job-search`, changeFrequency: "daily", priority: 0.9 },
  ];

  // Blog archive pagination pages ship noindex (matching the reference),
  // so they are deliberately excluded from the sitemap.

  // Published blog posts.
  const postSlugs = await getAllSlugs().catch(() => [] as string[]);
  const posts: MetadataRoute.Sitemap = postSlugs.map((slug) => ({
    url: `${base}/blog/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Open job detail pages.
  const jobSlugs = await getAllJobSlugs().catch(() => [] as string[]);
  const jobPages: MetadataRoute.Sitemap = jobSlugs.map((slug) => ({
    url: `${base}/jobs/${slug}`,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...posts, ...jobPages];
}
