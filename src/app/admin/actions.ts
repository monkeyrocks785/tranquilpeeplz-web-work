"use server";

import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  jobs,
  contactMessages,
  blogPosts,
  applications,
} from "@/lib/db/schema";
import {
  verifyPasscode,
  createSession,
  destroySession,
  isAdmin,
} from "@/lib/admin";

export type LoginState =
  | { status: "idle" }
  | { status: "error"; error: string }
  | { status: "ok" };

const loginSchema = z.object({
  passcode: z.string().min(1, "Enter the admin passcode."),
});

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({ passcode: formData.get("passcode") });
  if (!parsed.success) return { status: "error", error: "Enter the admin passcode." };

  if (!verifyPasscode(parsed.data.passcode)) {
    return { status: "error", error: "Incorrect passcode." };
  }

  await createSession();
  redirect("/admin/dashboard");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin");
}

/* ------------------------------------------------------------------ */
/* Moderation actions â€” every one re-checks the session first.         */
/* ------------------------------------------------------------------ */

async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin");
}

export async function approveJob(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await db.update(jobs).set({ status: "open" }).where(eq(jobs.id, id));
  revalidateTag("jobs", { expire: 0 });
  redirect("/admin/dashboard?tab=jobs");
}

export async function rejectJob(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await db.update(jobs).set({ status: "closed" }).where(eq(jobs.id, id));
  revalidateTag("jobs", { expire: 0 });
  redirect("/admin/dashboard?tab=jobs");
}

export async function closeJob(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await db.update(jobs).set({ status: "closed" }).where(eq(jobs.id, id));
  revalidateTag("jobs", { expire: 0 });
  redirect("/admin/dashboard?tab=jobs");
}

export async function markMessageRead(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await db.update(contactMessages).set({ read: true }).where(eq(contactMessages.id, id));
  revalidateTag("contact", { expire: 0 });
  redirect("/admin/dashboard?tab=messages");
}

export async function deleteMessage(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
  revalidateTag("contact", { expire: 0 });
  redirect("/admin/dashboard?tab=messages");
}

/* ----------------------------- Blog ------------------------------- */

const postSchema = z.object({
  title: z.string().trim().min(3).max(300),
  excerpt: z.string().trim().max(600).optional().or(z.literal("")),
  body: z.string().trim().min(10).max(50_000),
  category: z.string().trim().max(80).optional().or(z.literal("")),
  published: z.union([z.literal("on"), z.literal("true"), z.literal("false")]),
});

export type PostEditorState =
  | { status: "idle" }
  | { status: "saved"; id: string }
  | { status: "error"; error: string };

export async function savePost(
  _prev: PostEditorState,
  formData: FormData,
): Promise<PostEditorState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const parsed = postSchema.safeParse({
    title: formData.get("title"),
    excerpt: formData.get("excerpt") ?? "",
    body: formData.get("body"),
    category: formData.get("category") ?? "",
    published: formData.get("published") ? "on" : "false",
  });

  if (!parsed.success) {
    return {
      status: "error",
      error: parsed.error.issues[0]?.message ?? "Please check the form.",
    };
  }

  const published = parsed.data.published !== "false";
  const { slugify, } = await import("@/lib/utils");
  const { sql } = await import("drizzle-orm");

  try {
    if (id) {
      await db
        .update(blogPosts)
        .set({
          title: parsed.data.title,
          excerpt: parsed.data.excerpt || "",
          body: parsed.data.body,
          category: parsed.data.category || "Insights",
          published,
          publishedAt: published ? sql`coalesce(published_at, now())` : null,
        })
        .where(eq(blogPosts.id, id));
      revalidateTag("blog", { expire: 0 });
      return { status: "saved", id };
    }

    /* New post â€” build a unique slug from the title. */
    const base = slugify(parsed.data.title) || "post";
    let slug = base;
    let n = 1;
    for (;;) {
      const clash = await db
        .select({ slug: blogPosts.slug })
        .from(blogPosts)
        .where(eq(blogPosts.slug, slug))
        .limit(1);
      if (clash.length === 0) break;
      n += 1;
      slug = `${base}-${n}`;
    }

    const rows = await db
      .insert(blogPosts)
      .values({
        slug,
        title: parsed.data.title,
        excerpt: parsed.data.excerpt || "",
        body: parsed.data.body,
        category: parsed.data.category || "Insights",
        published,
        publishedAt: published ? new Date() : null,
      })
      .returning({ id: blogPosts.id });

    revalidateTag("blog", { expire: 0 });
    return { status: "saved", id: rows[0].id };
  } catch (err) {
    console.error("savePost failed", err);
    return { status: "error", error: "Couldn't save the post. Try again." };
  }
}

export async function deletePost(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await db.delete(blogPosts).where(eq(blogPosts.id, id));
  revalidateTag("blog", { expire: 0 });
  redirect("/admin/dashboard?tab=blog");
}

export async function togglePostPublished(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const current = String(formData.get("published") ?? "");
  const next = current === "true" ? false : true;

  const { sql } = await import("drizzle-orm");
  await db
    .update(blogPosts)
    .set({
      published: next,
      publishedAt: next ? sql`coalesce(published_at, now())` : null,
    })
    .where(eq(blogPosts.id, id));

  revalidateTag("blog", { expire: 0 });
  redirect("/admin/dashboard?tab=blog");
}

/* ------------------------- Applications ---------------------------- */

export async function setApplicationStatus(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "applied");

  const allowed = [
    "applied",
    "reviewing",
    "interview",
    "offered",
    "rejected",
  ] as const;
  if (!(allowed as readonly string[]).includes(status)) return;

  await db
    .update(applications)
    .set({ status: status as (typeof allowed)[number] })
    .where(eq(applications.id, id));

  revalidateTag("jobs", { expire: 0 });
  redirect("/admin/dashboard?tab=applications");
}

/* --------------------------- Companies ---------------------------- */

const companySchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(160),
});

/** Rename a company and its denormalised job rows in one transaction. */
export async function renameCompany(formData: FormData): Promise<void> {
  await requireAdmin();

  const parsed = companySchema.safeParse({
    id: formData.get("id"),
    name: formData.get("name"),
  });
  if (!parsed.success) redirect("/admin/dashboard?tab=companies");

  const { companies: companiesTable } = await import("@/lib/db/schema");
  await db.transaction(async (tx) => {
    await tx
      .update(companiesTable)
      .set({ name: parsed.data.name })
      .where(eq(companiesTable.id, parsed.data.id));
    await tx
      .update(jobs)
      .set({ companyName: parsed.data.name })
      .where(eq(jobs.companyId, parsed.data.id));
  });

  revalidateTag("jobs", { expire: 0 });
  redirect("/admin/dashboard?tab=companies");
}

/** Delete only when no jobs reference the company (keeps the board intact). */
export async function deleteCompany(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!z.uuid().safeParse(id).success) {
    redirect("/admin/dashboard?tab=companies");
  }

  const { companies: companiesTable } = await import("@/lib/db/schema");
  const { count } = await import("drizzle-orm");
  const refs = await db
    .select({ n: count() })
    .from(jobs)
    .where(eq(jobs.companyId, id));
  if ((refs[0]?.n ?? 0) > 0) redirect("/admin/dashboard?tab=companies");

  await db.delete(companiesTable).where(eq(companiesTable.id, id));
  revalidateTag("jobs", { expire: 0 });
  redirect("/admin/dashboard?tab=companies");
}
