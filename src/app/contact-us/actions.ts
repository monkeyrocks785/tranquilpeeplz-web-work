"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { sendEmail } from "@/lib/email";

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; error: string };

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(160),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  subject: z.string().trim().max(255).optional().or(z.literal("")),
  // The reference form labels the message "(optional)" — no minimum, and the
  // caller coalesces a missing value to "".
  message: z.string().trim().max(5000),
});

export async function submitContactForm(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    subject: formData.get("subject") ?? "",
    message: formData.get("message") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      error: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
    };
  }

  const { name, email, phone, subject, message } = parsed.data;

  try {
    await db.insert(contactMessages).values({
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
    });
  } catch {
    /* DB unreachable — still notify the owner below. */
  }

  const owner = process.env.OWNER_EMAIL;
  if (owner) {
    await sendEmail({
      to: owner,
      subject: `Contact form: ${subject || "New enquiry from " + name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\n\n${message || "—"}`,
      kind: "contact",
    });
  }

  return { status: "success" };
}
