import nodemailer from "nodemailer";
import { db } from "@/lib/db";
import { emailLogs } from "@/lib/db/schema";

export interface SendEmailOptions {
  to: string;
  subject: string;
  text: string;
  kind: string;
  html?: string;
}

/**
 * Sends mail over the SMTP credentials in .env and records the attempt in
 * email_logs so the admin panel can audit delivery. Never throws — a failed
 * email should not take down the request that triggered it.
 */
export async function sendEmail(opts: SendEmailOptions): Promise<boolean> {
  const { HOST, PORT, SECURE, USER, PASS } = process.env;

  if (!HOST || !USER || !PASS) {
    await log(opts, "skipped", "SMTP not configured");
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: HOST,
      port: Number(PORT ?? 587),
      secure: SECURE === "true",
      auth: { user: USER, pass: PASS },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || USER,
      to: opts.to,
      subject: opts.subject,
      text: opts.text,
      html: opts.html,
    });

    await log(opts, "sent");
    return true;
  } catch (err) {
    await log(opts, "failed", err instanceof Error ? err.message : String(err));
    return false;
  }
}

async function log(
  opts: SendEmailOptions,
  status: string,
  error?: string,
): Promise<void> {
  try {
    await db.insert(emailLogs).values({
      kind: opts.kind,
      to: opts.to,
      subject: opts.subject,
      body: opts.text,
      status,
      error: error ?? null,
    });
  } catch {
    /* logging is best-effort */
  }
}
