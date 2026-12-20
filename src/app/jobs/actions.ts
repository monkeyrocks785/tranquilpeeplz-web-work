"use server";

import { z } from "zod";
import { eq } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { db } from "@/lib/db";
import { applications, jobs } from "@/lib/db/schema";
import { sendEmail } from "@/lib/email";

export type ApplyState =
  | { status: "idle"; jobId?: string }
  | { status: "success" }
  | { status: "error"; error: string; jobId?: string };

const schema = z.object({
  jobId: z.string().uuid("Missing job reference."),
  name: z.string().trim().min(2, "Please enter your name.").max(160),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(40),
  resumeUrl: z
    .string()
    .trim()
    .url("Please paste a valid link (https://â€¦)")
    .max(512)
    .optional()
    .or(z.literal("")),
  note: z.string().trim().max(3000).optional().or(z.literal("")),
});

export async function submitApplication(
  _prev: ApplyState,
  formData: FormData,
): Promise<ApplyState> {
  const jobId = String(formData.get("jobId") ?? "");

  const parsed = schema.safeParse({
    jobId,
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    resumeUrl: formData.get("resumeUrl") ?? "",
    note: formData.get("note") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      error:
        parsed.error.issues[0]?.message ?? "Please check the form and try again.",
      jobId,
    };
  }

  const { name, email, phone, resumeUrl, note } = parsed.data;

  /* Confirm the job exists and is still open. */
  let jobTitle: string;
  try {
    const found = await db
      .select({ title: jobs.title, status: jobs.status })
      .from(jobs)
      .where(eq(jobs.id, jobId))
      .limit(1);

    if (found.length === 0) {
      return {
        status: "error",
        error: "This job is no longer accepting applications.",
        jobId,
      };
    }
    if (found[0].status !== "open") {
      return {
        status: "error",
        error: "This role has just been filled â€” check out our other openings.",
        jobId,
      };
    }
    jobTitle = found[0].title;
  } catch {
    return {
      status: "error",
      error: "We couldn't reach our server. Please try again in a moment.",
      jobId,
    };
  }

  try {
    await db.insert(applications).values({
      jobId,
      name,
      email,
      phone,
      resumeUrl: resumeUrl || null,
      note: note || null,
    });
  } catch {
    return {
      status: "error",
      error: "We couldn't save your application. Please try again.",
      jobId,
    };
  }

  /* Notify the owner (best-effort â€” sendEmail never throws). */
  const owner = process.env.OWNER_EMAIL;
  if (owner) {
    await sendEmail({
      to: owner,
      subject: `New application: ${jobTitle} â€” ${name}`,
      text: `Job: ${jobTitle}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nResume: ${resumeUrl || "â€”"}\n\nNote:\n${note || "â€”"}`,
      kind: "application",
    });
  }

  revalidateTag("jobs", { expire: 0 });

  return { status: "success" };
}
