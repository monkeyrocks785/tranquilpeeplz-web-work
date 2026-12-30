import Link from "next/link";
import { io } from "next/cache";
import { db } from "@/lib/db";
import { jobs } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { approveJob, rejectJob, closeJob } from "@/app/admin/actions";
import { timeAgo } from "@/lib/utils";

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-[#fff3cd] text-[#856404]",
  open: "bg-[#d4edda] text-[#155724]",
  closed: "bg-[#f8f9fa] text-[#6c757d]",
};

export async function JobsPanel() {
  await io();

  let rows: Array<{
    id: string;
    title: string;
    companyName: string;
    status: string;
    location: string;
    createdAt: Date;
    contactName: string | null;
    contactEmail: string | null;
  }> = [];

  try {
    rows = await db
      .select({
        id: jobs.id,
        title: jobs.title,
        companyName: jobs.companyName,
        status: jobs.status,
        location: jobs.location,
        createdAt: jobs.createdAt,
        contactName: jobs.contactName,
        contactEmail: jobs.contactEmail,
      })
      .from(jobs)
      .orderBy(desc(jobs.createdAt))
      .limit(200);
  } catch {
    rows = [];
  }

  const pending = rows.filter((r) => r.status === "pending").length;
  const open = rows.filter((r) => r.status === "open").length;

  return (
    <div className="admin-panel">
      <div className="job-hero" style={{ padding: "20px 20px 30px" }}>
        <h1 style={{ fontSize: "48px", fontWeight: 600, color: "#1b254b", margin: 0 }}>
          Jobs
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {rows.length} total · {open} live · {pending} awaiting review
        </p>
      </div>

      <div className="job-search-form" style={{ margin: "0 0 30px" }}>
        <Link href="/post-a-job" className="reset-btn" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", height: "56px", padding: "0 20px" }}>
          Open public form
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="job-card" style={{ textAlign: "center", padding: "40px 25px" }}>
          <h3 className="text-lg font-semibold text-[#1b254b] mb-2">No jobs yet</h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Submissions from{" "}
            <Link href="/post-a-job" className="text-[#ff6b35] no-underline">
              /post-a-job
            </Link>{" "}
            appear here for review.
          </p>
        </div>
      ) : (
        <div className="job-list" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
          {rows.map((r) => (
            <div key={r.id} className="job-card" style={{ padding: "25px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flexStart", gap: "16px" }}>
                <div style={{ flex: 1, minWidth: "280px" }}>
                  <h3 className="text-lg font-semibold text-[#1b254b]" style={{ margin: "0 0 8px" }}>
                    <Link href={`/jobs/${r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="no-underline text-[#1b254b] hover:text-[#ff6b35]">
                      {r.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-gray-600" style={{ margin: "0 0 4px" }}>{r.companyName}</p>
                  <p className="text-sm text-gray-600" style={{ margin: 0 }}>{r.location} · {timeAgo(r.createdAt)}</p>
                  {r.contactEmail ? (
                    <p className="mt-2 text-xs text-gray-500" style={{ margin: 0 }}>
                      {r.contactName} · {r.contactEmail}
                    </p>
                  ) : null}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                  <span
                    className="rounded px-2 py-0.5 text-xs font-semibold capitalize"
                    style={{
                      background: STATUS_STYLE[r.status]?.split(" ")[0] || "transparent",
                      color: STATUS_STYLE[r.status]?.split(" ")[1] || "#6c757d",
                    }}
                  >
                    {r.status}
                  </span>

                  <div style={{ display: "flex", gap: "8px" }}>
                    {r.status !== "open" ? (
                      <form action={approveJob} style={{ display: "inline" }}>
                        <input type="hidden" name="id" value={r.id} />
                        <button
                          type="submit"
                          className="search-btn"
                          style={{ padding: "10px 16px", fontSize: "14px", height: "auto" }}
                        >
                          Approve
                        </button>
                      </form>
                    ) : (
                      <form action={closeJob} style={{ display: "inline" }}>
                        <input type="hidden" name="id" value={r.id} />
                        <button
                          type="submit"
                          className="reset-btn"
                          style={{ padding: "10px 16px", fontSize: "14px", height: "auto" }}
                        >
                          Take down
                        </button>
                      </form>
                    )}
                    {r.status === "pending" ? (
                      <form action={rejectJob} style={{ display: "inline" }}>
                        <input type="hidden" name="id" value={r.id} />
                        <button
                          type="submit"
                          className="reset-btn"
                          style={{ padding: "10px 16px", fontSize: "14px", height: "auto", borderColor: "#dc2626", color: "#dc2626" }}
                        >
                          Reject
                        </button>
                      </form>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-6 text-xs text-gray-600" style={{ textAlign: "center" }}>
        Approved roles go live on{" "}
        <Link href="/job-search" className="text-[#ff6b35] no-underline">
          /job-search
        </Link>{" "}
        immediately.
      </p>
    </div>
  );
}