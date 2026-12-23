import { io } from "next/cache";
import { db } from "@/lib/db";
import { emailLogs } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { timeAgo } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  sent: "bg-emerald-100 text-emerald-700",
  failed: "bg-danger/10 text-danger",
  skipped: "bg-amber-100 text-amber-700",
  queued: "bg-surface-soft text-muted",
};

export async function EmailPanel() {
  /* Keeps the `timeAgo()` read out of the prerender — see jobs-panel. */
  await io();

  let rows: Array<{
    id: string;
    kind: string;
    to: string;
    subject: string;
    body: string | null;
    status: string;
    error: string | null;
    createdAt: Date;
  }> = [];

  try {
    rows = await db
      .select()
      .from(emailLogs)
      .orderBy(desc(emailLogs.createdAt))
      .limit(200);
  } catch {
    rows = [];
  }

  const sent = rows.filter((r) => r.status === "sent").length;
  const failed = rows.filter((r) => r.status === "failed").length;
  const skipped = rows.filter((r) => r.status === "skipped").length;

  return (
    <div>
      <h1 className="text-2xl">Email log</h1>
      <p className="mt-1 text-sm text-muted">
        {rows.length} attempts · {sent} sent · {failed} failed · {skipped} skipped
        (unconfigured)
      </p>

      {rows.length === 0 ? (
        <div className="card mt-6 p-10 text-center text-sm text-muted">
          No email attempts yet. Contact-form, job-application, and post-a-job
          notifications appear here once submitted.
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((r) => (
            <li key={r.id} className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg">{r.subject}</h2>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase ${
                        STATUS_STYLES[r.status] ?? STATUS_STYLES.queued
                      }`}
                    >
                      {r.status}
                    </span>
                    <span className="rounded bg-surface-soft px-2 py-0.5 text-[11px] font-medium text-muted">
                      {r.kind}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    To <a href={`mailto:${r.to}`} className="text-primary">{r.to}</a>{" "}
                    · {timeAgo(r.createdAt)}
                  </p>
                </div>
              </div>

              {r.error ? (
                <p className="mt-3 rounded border border-danger/30 bg-danger/5 px-3 py-2 font-mono text-xs text-danger">
                  {r.error}
                </p>
              ) : null}

              {r.body ? (
                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-medium text-muted hover:text-body">
                    Message body
                  </summary>
                  <p className="mt-2 whitespace-pre-line border-t border-border pt-3 text-sm leading-relaxed text-body">
                    {r.body}
                  </p>
                </details>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
