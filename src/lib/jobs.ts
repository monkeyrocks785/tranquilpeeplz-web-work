import { cacheLife, cacheTag } from "next/cache";
import { and, count, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { jobs, companies, type Job } from "@/lib/db/schema";

export type JobSummary = Pick<
  Job,
  | "id"
  | "slug"
  | "title"
  | "companyName"
  | "industry"
  | "location"
  | "workMode"
  | "employmentType"
  | "experienceMin"
  | "experienceMax"
  | "salaryMin"
  | "salaryMax"
  | "featured"
  | "summary"
  | "createdAt"
>;

export interface JobFilters {
  q?: string;
  industry?: string;
  employmentType?: string;
  location?: string;
  workMode?: string;
}

function openJobConditions(filters: JobFilters) {
  const conditions = [eq(jobs.status, "open")];

  if (filters.q) {
    const like = `%${filters.q}%`;
    conditions.push(
      or(
        ilike(jobs.title, like),
        ilike(jobs.companyName, like),
        ilike(jobs.summary, like),
        // skills is jsonb — cast before ilike, or the query errors out
        // (the catch-all below would silently return zero results)
        sql`cast(${jobs.skills} as text) ilike ${like}`,
      )!,
    );
  }
  if (filters.industry) {
    conditions.push(ilike(jobs.industry, filters.industry));
  }
  if (filters.employmentType) {
    conditions.push(eq(jobs.employmentType, filters.employmentType as Job["employmentType"]));
  }
  if (filters.workMode) {
    conditions.push(eq(jobs.workMode, filters.workMode as Job["workMode"]));
  }
  if (filters.location) {
    conditions.push(ilike(jobs.location, `%${filters.location}%`));
  }
  return conditions;
}

/** Open roles for the board. Cached + tagged for admin approval invalidation. */
export async function getOpenJobs(
  limit = 50,
  filters: JobFilters = {},
): Promise<JobSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs");

  try {
    const conditions = openJobConditions(filters);

    const rows = await db
      .select({
        id: jobs.id,
        slug: jobs.slug,
        title: jobs.title,
        companyName: jobs.companyName,
        industry: jobs.industry,
        location: jobs.location,
        workMode: jobs.workMode,
        employmentType: jobs.employmentType,
        experienceMin: jobs.experienceMin,
        experienceMax: jobs.experienceMax,
        salaryMin: jobs.salaryMin,
        salaryMax: jobs.salaryMax,
        featured: jobs.featured,
        summary: jobs.summary,
        createdAt: jobs.createdAt,
      })
      .from(jobs)
      .where(and(...conditions))
      .orderBy(desc(jobs.featured), desc(jobs.createdAt))
      .limit(limit);

    return rows as JobSummary[];
  } catch {
    return [];
  }
}

/** Paginated board query: one page of jobs + total count for page links. */
export async function searchOpenJobs(
  page: number,
  perPage: number,
  filters: JobFilters = {},
): Promise<{ items: JobSummary[]; total: number; totalPages: number }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs");

  try {
    const conditions = openJobConditions(filters);

    const [{ n }] = await db
      .select({ n: count() })
      .from(jobs)
      .where(and(...conditions));

    const total = n ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    const safePage = Math.min(Math.max(1, page), totalPages);

    const rows = await db
      .select({
        id: jobs.id,
        slug: jobs.slug,
        title: jobs.title,
        companyName: jobs.companyName,
        industry: jobs.industry,
        location: jobs.location,
        workMode: jobs.workMode,
        employmentType: jobs.employmentType,
        experienceMin: jobs.experienceMin,
        experienceMax: jobs.experienceMax,
        salaryMin: jobs.salaryMin,
        salaryMax: jobs.salaryMax,
        featured: jobs.featured,
        summary: jobs.summary,
        createdAt: jobs.createdAt,
      })
      .from(jobs)
      .where(and(...conditions))
      .orderBy(desc(jobs.featured), desc(jobs.createdAt))
      .limit(perPage)
      .offset((safePage - 1) * perPage);

    return { items: rows as JobSummary[], total, totalPages };
  } catch {
    return { items: [], total: 0, totalPages: 1 };
  }
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs", `job:${slug}`);

  try {
    const rows = await db.select().from(jobs).where(eq(jobs.slug, slug)).limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function getAllJobSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("days");
  cacheTag("jobs");

  try {
    const rows = await db
      .select({ slug: jobs.slug })
      .from(jobs)
      .where(eq(jobs.status, "open"));
    return rows.map((r) => r.slug);
  } catch {
    return [];
  }
}

/** Distinct industries for the filter rail. */
export async function getIndustries(): Promise<string[]> {
  "use cache";
  cacheLife("days");
  cacheTag("jobs");

  try {
    const rows = await db
      .selectDistinct({ industry: jobs.industry })
      .from(jobs)
      .where(eq(jobs.status, "open"))
      .orderBy(jobs.industry);
    return rows.map((r) => r.industry);
  } catch {
    return [];
  }
}

/** Companies referenced by the seeded board (used by admin stats). */
export async function countOpenJobs(): Promise<number> {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs");

  try {
    const rows = await db
      .select({ n: sql<number>`count(*)::int` })
      .from(jobs)
      .where(eq(jobs.status, "open"));
    return rows[0]?.n ?? 0;
  } catch {
    return 0;
  }
}

export { companies };
