import { io } from "next/cache";
import { db } from "@/lib/db";
import { emailLogs } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { timeAgo } from "@/lib/utils";

const STATUS_BG: Record<string, string> = {
  sent: "#d4edda",
  failed: "#f8d7da",
  skipped: "#fff3cd",
  queued: "#f8f9fa",
};

const STATUS_TEXT: Record<string, string> = {
  sent: "#155724",
  failed: "#721c24",
  skipped: "#856404",
  queued: "#6c757d",
};

export async function EmailPanel() {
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
    <div className="admin-panel">
      <div className="job-hero" style={{ padding: "20px 20px 30px" }}>
        <h1 style={{ fontSize: "48px", fontWeight: 600, color: "#1b254b", margin: 0 }}>
          Email log
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {rows.length} attempts · {sent} sent · {failed} failed · {skipped} skipped (unconfigured)
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="job-card" style={{ textAlign: "center", padding: "40px 25px" }}>
          <h3 className="text-lg font-semibold text-[#1b254b] mb-2">No email attempts yet</h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Contact-form, job-application, and post-a-job notifications appear here once submitted.
          </p>
        </div>
      ) : (
        <div className="job-list" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
          {rows.map((r) => (
            <div key={r.id} className="job-card" style={{ padding: "25px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flexStart", gap: "16px" }}>
                <div style={{ flex: 1, minWidth: "280px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <h3 className="text-lg font-semibold text-[#1b254b]" style={{ margin: 0 }}>
                      {r.subject}
                    </h3>
                    <span
                      className="rounded px-2 py-0.5 text-[11px] font-semibold uppercase"
                      style={{
                        background: STATUS_BG[r.status] || "#f8f9fa",
                        color: STATUS_TEXT[r.status] || "#6c757d",
                      }}
                    >
                      {r.status}
                    </span>
                    <span className="rounded px-2 py-0.5 text-[11px] font-medium text-gray-600" style={{ background: "#f8f9fa" }}>
                      {r.kind}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600" style={{ margin: 0 }}>
                    To <a href={`mailto:${r.to}`} className="text-[#ff6b35] no-underline">{r.to}</a> · {timeAgo(r.createdAt)}
                  </p>
                </div>
              </div>

              {r.error ? (
                <p className="mt-3 font-mono text-xs text-[#721c24]" style={{ padding: "12px 16px", background: "#f8d7da", border: "1px solid #f5c6cb", borderRadius: "4px", margin: 0 }}>
                  {r.error}
                </p>
              ) : null}

              {r.body ? (
                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-medium text-gray-600 hover:text-[#1b254b]">
                    Message body
                  </summary>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-600" style={{ paddingTop: "12px", borderTop: "1px solid #ddd", margin: 0 }}>
                    {r.body}
                  </p>
                </details>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}