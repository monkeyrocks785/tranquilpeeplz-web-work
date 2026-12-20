"use server";

import { z } from "zod";
import { revalidateTag } from "next/cache";
import { db } from "@/lib/db";
import { jobs, companies } from "@/lib/db/schema";
import { slugify } from "@/lib/utils";
import { sendEmail } from "@/lib/email";
import { eq } from "drizzle-orm";

export type PostJobState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; error: string };

/** Empty input â†’ null; otherwise a non-negative number (â‚¹ lakhs p.a.). */
const salaryField = z.preprocess(
  (v) => {
    if (v === "" || v === null || v === undefined) return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  },
  z.number().min(0, "Salary can't be negative.").max(10000).nullable(),
);

const lineList = z
  .string()
  .trim()
  .transform((v) =>
    v
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
  );

const schema = z.object({
  title: z.string().trim().min(3, "Please enter a job title.").max(200),
  companyName: z.string().trim().min(2, "Please enter a company name.").max(160),
  industry: z.string().trim().min(1, "Please select an industry.").max(120),
  location: z.string().trim().min(2, "Please enter a location.").max(160),
  workMode: z.enum(["onsite", "hybrid", "remote"]),
  employmentType: z.enum(["full-time", "part-time", "contract", "internship"]),
  openings: z.coerce.number().int().min(1).max(999).default(1),
  experienceMin: z.coerce.number().int().min(0).max(60).default(0),
  experienceMax: z.coerce.number().int().min(0).max(60).default(0),
  salaryMin: salaryField,
  salaryMax: salaryField,
  summary: z.string().trim().min(20, "Please write at least 20 characters.").max(600),
  description: z.string().trim().max(8000).optional().or(z.literal("")),
  responsibilities: lineList.optional(),
  requirements: lineList.optional(),
  skillsCsv: z.string().trim().max(600).optional().or(z.literal("")),
  contactName: z.string().trim().min(2, "Please enter your name.").max(160),
  contactEmail: z.string().trim().email("Please enter a valid email address.").max(255),
  contactPhone: z.string().trim().max(40).optional().or(z.literal("")),
});

/** Appends -2, -3â€¦ until the slug is free. */
async function uniqueSlug(base: string): Promise<string> {
  let slug = base || "job";
  let n = 1;
  for (;;) {
    const rows = await db
      .select({ slug: jobs.slug })
      .from(jobs)
      .where(eq(jobs.slug, slug))
      .limit(1);
    if (rows.length === 0) return slug;
    n += 1;
    slug = `${base}-${n}`;
  }
}

export async function submitJob(
  _prev: PostJobState,
  formData: FormData,
): Promise<PostJobState> {
  const parsed = schema.safeParse({
    title: formData.get("title"),
    companyName: formData.get("companyName"),
    industry: formData.get("industry"),
    location: formData.get("location"),
    workMode: formData.get("workMode") ?? "onsite",
    employmentType: formData.get("employmentType") ?? "full-time",
    openings: formData.get("openings") ?? 1,
    experienceMin: formData.get("experienceMin") ?? 0,
    experienceMax: formData.get("experienceMax") ?? 0,
    salaryMin: formData.get("salaryMin") || NaN,
    salaryMax: formData.get("salaryMax") || NaN,
    summary: formData.get("summary"),
    description: formData.get("description") ?? "",
    responsibilities: formData.get("responsibilities") ?? "",
    requirements: formData.get("requirements") ?? "",
    skillsCsv: formData.get("skills") ?? "",
    contactName: formData.get("contactName"),
    contactEmail: formData.get("contactEmail"),
    contactPhone: formData.get("contactPhone") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      error:
        parsed.error.issues[0]?.message ?? "Please check the form and try again.",
    };
  }

  const d = parsed.data;
  const { salaryMin, salaryMax } = d;
  const skills = (d.skillsCsv ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 30);

  try {
    /* Reuse an existing company record when we can. */
    const existingCompany = await db
      .select({ id: companies.id })
      .from(companies)
      .where(eq(companies.name, d.companyName))
      .limit(1);

    const companyId =
      existingCompany[0]?.id ??
      (
        await db
          .insert(companies)
          .values({ name: d.companyName })
          .returning({ id: companies.id })
      )[0].id;

    const slug = await uniqueSlug(slugify(d.title));

    await db.insert(jobs).values({
      slug,
      status: "pending",
      title: d.title,
      companyId,
      companyName: d.companyName,
      industry: d.industry,
      location: d.location,
      workMode: d.workMode,
      employmentType: d.employmentType,
      experienceMin: d.experienceMin,
      experienceMax: Math.max(d.experienceMin, d.experienceMax),
      salaryMin,
      salaryMax,
      openings: d.openings,
      summary: d.summary,
      description: d.description || "",
      responsibilities: d.responsibilities ?? [],
      requirements: d.requirements ?? [],
      skills,
      contactName: d.contactName,
      contactEmail: d.contactEmail,
      contactPhone: d.contactPhone || null,
    });

    const owner = process.env.OWNER_EMAIL;
    if (owner) {
      await sendEmail({
        to: owner,
        subject: `New job submission for review: ${d.title}`,
        text: `Company: ${d.companyName}\nRole: ${d.title}\nLocation: ${d.location} (${d.workMode})\nType: ${d.employmentType}\n\nSummary:\n${d.summary}\n\nContact: ${d.contactName} Â· ${d.contactEmail} Â· ${d.contactPhone || "â€”"}`,
        kind: "job-submission",
      });
    }

    revalidateTag("jobs", { expire: 0 });
    return { status: "success" };
  } catch (err) {
    console.error("submitJob failed", err);
    return {
      status: "error",
      error: "We couldn't submit your posting. Please try again shortly.",
    };
  }
}
