/**
 * Idempotent seed for a clean database: creates the demo companies and open
 * roles the job board needs to look alive on first deploy, plus the 14 blog
 * posts captured from the reference site (src/lib/db/blog-seed.json — built by
 * `node reference/build-ref.mjs --posts`).
 *
 *   npm run db:seed
 *
 * Blog posts are inserted only when their slug is missing, so edits made in
 * /admin/dashboard?tab=blog are never overwritten by a re-seed.
 */
import { config } from "dotenv";
config({ path: ".env" });

import { readFileSync } from "node:fs";
import { count, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { blogPosts, companies, jobs } from "./schema";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing — run this from the repo root.");
  process.exit(1);
}

const pool = new Pool({
  connectionString: url,
  ssl: url.includes("sslmode=require") ? { rejectUnauthorized: false } : undefined,
});
const db = drizzle(pool, { schema });

interface SeedJob {
  company: string;
  title: string;
  industry: string;
  location: string;
  workMode: "onsite" | "hybrid" | "remote";
  employmentType: "full-time" | "part-time" | "contract" | "internship";
  experienceMin: number;
  experienceMax: number;
  salaryMin: number | null;
  salaryMax: number | null;
  openings: number;
  featured?: boolean;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
}

const SEED: SeedJob[] = [
  {
    company: "Mechtrix",
    title: "Senior Frontend Engineer",
    industry: "IT",
    location: "Bangalore",
    workMode: "hybrid",
    employmentType: "full-time",
    experienceMin: 4,
    experienceMax: 8,
    salaryMin: 18,
    salaryMax: 28,
    openings: 1,
    featured: true,
    summary:
      "Lead the web experience for a fast-growing engineering platform — React, TypeScript and a genuine say in product direction.",
    description:
      "You'll own the customer-facing web app end to end, from architecture decisions to the last pixel. The team is small, senior and ships weekly, and you'll work directly with the founders on roadmap priorities.\n\nThis is a role for someone who cares about performance budgets, accessibility and the craft of an interface people use every day.",
    responsibilities: [
      "Own the React/Next.js application architecture and performance budget",
      "Partner with design on a component system used across products",
      "Mentor junior engineers through reviews and pairing",
      "Drive accessibility and Core Web Vitals improvements",
    ],
    requirements: [
      "4+ years building production web applications with React",
      "Strong TypeScript and state-management experience",
      "Comfortable owning a codebase, not just tickets",
      "Clear written and verbal communication",
    ],
    skills: ["React", "TypeScript", "Next.js", "CSS", "Accessibility"],
  },
  {
    company: "SmarTek21",
    title: "Data Engineer",
    industry: "IT",
    location: "Bangalore",
    workMode: "onsite",
    employmentType: "full-time",
    experienceMin: 3,
    experienceMax: 6,
    salaryMin: 12,
    salaryMax: 22,
    openings: 2,
    summary:
      "Build and maintain the pipelines that move millions of records a day into analytics our clients actually trust.",
    description:
      "You'll work across ingestion, transformation and warehousing — designing jobs that are observable, testable and cheap to run. Expect real ownership of production systems from week one.",
    responsibilities: [
      "Design and maintain batch and streaming data pipelines",
      "Model data for analytics and downstream services",
      "Improve pipeline reliability, monitoring and cost",
      "Work with stakeholders to define data contracts",
    ],
    requirements: [
      "3+ years in a data engineering role",
      "Strong SQL and Python",
      "Experience with Airflow, dbt or equivalent",
      "Cloud warehouse experience (Snowflake, BigQuery or Redshift)",
    ],
    skills: ["SQL", "Python", "Airflow", "dbt", "Snowflake"],
  },
  {
    company: "Aditya Birla Capital",
    title: "Relationship Manager — Wealth",
    industry: "Finance",
    location: "Mumbai",
    workMode: "onsite",
    employmentType: "full-time",
    experienceMin: 3,
    experienceMax: 7,
    salaryMin: 8,
    salaryMax: 14,
    openings: 3,
    summary:
      "Manage and grow a portfolio of high-net-worth clients with a brand that opens doors — and a team that backs you.",
    description:
      "You'll be responsible for deepening client relationships across investment products, running periodic reviews and bringing the right specialists into each conversation.",
    responsibilities: [
      "Manage and grow an assigned HNI portfolio",
      "Run quarterly reviews and financial planning conversations",
      "Collaborate with product specialists on complex requirements",
      "Maintain strict regulatory and compliance standards",
    ],
    requirements: [
      "3+ years in wealth management or private banking",
      "AMFI/NISM certification",
      "Track record of retaining and growing assets",
      "Excellent relationship and communication skills",
    ],
    skills: ["Wealth Management", "Client Relations", "Financial Planning", "NISM"],
  },
  {
    company: "Kazam EV Tech Pvt Ltd",
    title: "Field Operations Executive",
    industry: "Manufacturing",
    location: "Bangalore",
    workMode: "onsite",
    employmentType: "full-time",
    experienceMin: 1,
    experienceMax: 4,
    salaryMin: 4,
    salaryMax: 7,
    openings: 4,
    summary:
      "Keep our charging network running — install, inspect and troubleshoot across the city with a team that's building something new.",
    description:
      "A hands-on field role covering installation, preventive maintenance and first-line troubleshooting of charging infrastructure, working closely with the operations control room.",
    responsibilities: [
      "Install and commission charging equipment at partner sites",
      "Perform scheduled preventive maintenance",
      "Diagnose and resolve field faults within SLA",
      "Maintain accurate site and service records",
    ],
    requirements: [
      "ITI/Diploma or equivalent practical experience",
      "Two-wheeler and valid driving licence",
      "Comfortable with field travel across Bangalore",
      "Basic electrical troubleshooting knowledge",
    ],
    skills: ["Field Operations", "Maintenance", "Troubleshooting", "EV Charging"],
  },
  {
    company: "Homesfy Realty Ltd",
    title: "Performance Marketing Manager",
    industry: "E-commerce",
    location: "Bangalore",
    workMode: "hybrid",
    employmentType: "full-time",
    experienceMin: 5,
    experienceMax: 9,
    salaryMin: 15,
    salaryMax: 25,
    openings: 1,
    featured: true,
    summary:
      "Own the paid growth engine end to end — budget, creative testing and attribution for a brand scaling across cities.",
    description:
      "You'll run search, social and programmatic with a clear CAC target, build the reporting layer the leadership team trusts, and partner with creative on testing that actually moves numbers.",
    responsibilities: [
      "Own paid media budget and CAC/ROAS targets",
      "Build and iterate the creative testing roadmap",
      "Own measurement, attribution and weekly reporting",
      "Manage agency and in-house specialists",
    ],
    requirements: [
      "5+ years running performance marketing at scale",
      "Deep Google Ads and Meta Ads experience",
      "Strong analytical skills — comfortable in spreadsheets and SQL",
      "Experience in real estate, proptech or a high-ticket vertical",
    ],
    skills: ["Google Ads", "Meta Ads", "GA4", "Attribution", "Analytics"],
  },
  {
    company: "Yethi Consulting Pvt Ltd",
    title: "QA Automation Engineer",
    industry: "IT",
    location: "Hyderabad",
    workMode: "remote",
    employmentType: "contract",
    experienceMin: 2,
    experienceMax: 5,
    salaryMin: 7,
    salaryMax: 13,
    openings: 2,
    summary:
      "Build the test automation suite for banking data-migration projects — where a missed edge case is not an option.",
    description:
      "A 12-month contract designing and maintaining automation for data validation and regression across core banking migrations.",
    responsibilities: [
      "Design and maintain Selenium/Playwright automation suites",
      "Author data-validation tests for migration runs",
      "Report defects clearly and track them to closure",
      "Participate in sprint estimation and release sign-off",
    ],
    requirements: [
      "2+ years test automation experience",
      "Strong SQL for data validation",
      "Experience with Java or Python test frameworks",
      "Banking or financial data exposure is a plus",
    ],
    skills: ["Selenium", "Playwright", "SQL", "Java", "Test Automation"],
  },
  {
    company: "MomJunction",
    title: "Content Writer — Parenting",
    industry: "Education",
    location: "Bangalore",
    workMode: "hybrid",
    employmentType: "full-time",
    experienceMin: 2,
    experienceMax: 5,
    salaryMin: 5,
    salaryMax: 9,
    openings: 2,
    summary:
      "Write genuinely useful, medically-reviewed content for parents — research-led, warm and free of fluff.",
    description:
      "You'll own articles and guides across pregnancy, baby care and child development, working with our medical reviewers to keep everything accurate and readable.",
    responsibilities: [
      "Research and write long-form parenting content",
      "Work with medical reviewers on accuracy",
      "Optimise content for search intent",
      "Update and refresh existing evergreen articles",
    ],
    requirements: [
      "2+ years of content writing experience",
      "Excellent research and interviewing skills",
      "Strong editorial judgement and fact-checking habits",
      "Basic SEO understanding",
    ],
    skills: ["Content Writing", "SEO", "Research", "Editing"],
  },
  {
    company: "AVI-SPL",
    title: "Audiovisual Technician",
    industry: "Manufacturing",
    location: "Chennai",
    workMode: "onsite",
    employmentType: "contract",
    experienceMin: 2,
    experienceMax: 6,
    salaryMin: 5,
    salaryMax: 9,
    openings: 3,
    summary:
      "Install, commission and support AV and collaboration systems in corporate and campus environments.",
    description:
      "A field-based contract covering rack build, cable termination, commissioning and post-install support for meeting-room and auditorium systems.",
    responsibilities: [
      "Install and terminate AV and network cabling",
      "Commission room systems and verify signal flow",
      "Perform handover training with client teams",
      "Provide post-installation support and fixes",
    ],
    requirements: [
      "2+ years AV or low-voltage installation experience",
      "Familiarity with Dante, HDBaseT and IP video",
      "Comfortable reading drawings and schematics",
      "Willingness to travel within the region",
    ],
    skills: ["AV Installation", "Dante", "HDBaseT", "Commissioning"],
  },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200);
}

async function uniqueSlug(base: string): Promise<string> {
  let slug = base;
  let n = 1;
  for (;;) {
    const clash = await db
      .select({ slug: jobs.slug })
      .from(jobs)
      .where(eq(jobs.slug, slug))
      .limit(1);
    if (clash.length === 0) return slug;
    n += 1;
    slug = `${base}-${n}`;
  }
}

interface SeedPost {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  coverUrl: string;
  author: string;
  readMinutes: number;
  publishedAt: string | null;
}

/** Insert the captured reference posts whose slug isn't in blog_posts yet. */
async function seedBlog(): Promise<void> {
  let seed: SeedPost[];
  try {
    seed = JSON.parse(readFileSync(new URL("./blog-seed.json", import.meta.url), "utf8"));
  } catch {
    console.log("Blog seed file missing — run `node reference/build-ref.mjs --posts` first.");
    return;
  }

  let created = 0;
  let skipped = 0;

  for (const post of seed) {
    const clash = await db
      .select({ slug: blogPosts.slug })
      .from(blogPosts)
      .where(eq(blogPosts.slug, post.slug))
      .limit(1);

    if (clash.length > 0) {
      skipped += 1;
      continue;
    }

    await db.insert(blogPosts).values({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      body: post.body,
      category: post.category,
      coverUrl: post.coverUrl || null,
      author: post.author,
      readMinutes: post.readMinutes,
      published: true,
      publishedAt: post.publishedAt ? new Date(post.publishedAt) : null,
    });
    created += 1;
    console.log(`  + ${post.title.slice(0, 60)}`);
  }

  console.log(`Blog: ${created} inserted, ${skipped} already present (${seed.length} in seed file).`);
}

async function main() {
  await seedBlog();

  const [{ n: existing }] = await db
    .select({ n: count() })
    .from(jobs)
    .where(eq(jobs.status, "open"));

  if (existing > 0) {
    console.log(`Skipping seed — ${existing} open jobs already exist.`);
    await pool.end();
    return;
  }

  let created = 0;

  for (const job of SEED) {
    const existingCompany = await db
      .select({ id: companies.id })
      .from(companies)
      .where(eq(companies.name, job.company))
      .limit(1);

    const companyId =
      existingCompany[0]?.id ??
      (
        await db
          .insert(companies)
          .values({ name: job.company })
          .returning({ id: companies.id })
      )[0].id;

    const slug = await uniqueSlug(slugify(`${job.title}-${job.company}`));

    await db.insert(jobs).values({
      slug,
      status: "open",
      title: job.title,
      companyId,
      companyName: job.company,
      industry: job.industry,
      location: job.location,
      workMode: job.workMode,
      employmentType: job.employmentType,
      experienceMin: job.experienceMin,
      experienceMax: job.experienceMax,
      salaryMin: job.salaryMin,
      salaryMax: job.salaryMax,
      openings: job.openings,
      featured: job.featured ?? false,
      summary: job.summary,
      description: job.description,
      responsibilities: job.responsibilities,
      requirements: job.requirements,
      skills: job.skills,
      contactName: "Tranquil Peeplz Recruiting",
      contactEmail: "contact@tranquilpeeplz.com",
    });

    created += 1;
    console.log(`  ✓ ${job.title} — ${job.company}`);
  }

  console.log(`\nSeeded ${created} jobs across ${SEED.length} companies.`);
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
