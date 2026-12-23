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
  // Prefer SMTP_URL (single-URL form: smtps://user:pass@host:465),
  // then SMTP_* vars (the names actually defined in .env / Vercel),
  // then legacy bare HOST/PORT/... names as a last resort.
  const smtpUrl = process.env.SMTP_URL;
  const host = process.env.SMTP_HOST ?? process.env.HOST;
  const port = process.env.SMTP_PORT ?? process.env.PORT;
  const secure = process.env.SMTP_SECURE ?? process.env.SECURE;
  const user = process.env.SMTP_USER ?? process.env.USER;
  const pass = process.env.SMTP_PASS ?? process.env.PASS;

  if (!smtpUrl && (!host || !user || !pass)) {
    await log(opts, "skipped", "SMTP not configured (set SMTP_URL or SMTP_HOST/SMTP_USER/SMTP_PASS)");
    return false;
  }

  try {
    const transporter = smtpUrl
      ? nodemailer.createTransport(smtpUrl)
      : nodemailer.createTransport({
          host,
          port: Number(port ?? 587),
          secure: secure === "true",
          auth: { user, pass },
        });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || user,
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
