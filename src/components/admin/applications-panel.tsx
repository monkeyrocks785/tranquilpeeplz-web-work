import Link from "next/link";
import { io } from "next/cache";
import { db } from "@/lib/db";
import { applications, jobs } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { setApplicationStatus } from "@/app/admin/actions";
import { timeAgo } from "@/lib/utils";

const STATUSES = ["applied", "reviewing", "interview", "offered", "rejected"];

const BADGE_BG: Record<string, string> = {
  applied: "#f8f9fa",
  reviewing: "#fff3cd",
  interview: "#cce5ff",
  offered: "#d4edda",
  rejected: "#f8d7da",
};

const BADGE_TEXT: Record<string, string> = {
  applied: "#6c757d",
  reviewing: "#856404",
  interview: "#004085",
  offered: "#155724",
  rejected: "#721c24",
};

export async function ApplicationsPanel() {
  await io();

  let rows: Array<{
    id: string;
    status: string;
    name: string;
    email: string;
    phone: string | null;
    resumeUrl: string | null;
    note: string | null;
    createdAt: Date;
    jobTitle: string;
  }> = [];

  try {
    rows = await db
      .select({
        id: applications.id,
        status: applications.status,
        name: applications.name,
        email: applications.email,
        phone: applications.phone,
        resumeUrl: applications.resumeUrl,
        note: applications.note,
        createdAt: applications.createdAt,
        jobTitle: jobs.title,
      })
      .from(applications)
      .innerJoin(jobs, eq(applications.jobId, jobs.id))
      .orderBy(desc(applications.createdAt))
      .limit(200);
  } catch {
    rows = [];
  }

  return (
    <div className="admin-panel">
      <div className="job-hero" style={{ padding: "20px 20px 30px" }}>
        <h1 style={{ fontSize: "48px", fontWeight: 600, color: "#1b254b", margin: 0 }}>
          Applications
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {rows.length} received
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="job-card" style={{ textAlign: "center", padding: "40px 25px" }}>
          <h3 className="text-lg font-semibold text-[#1b254b] mb-2">No applications yet</h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Candidates applying via{" "}
            <Link href="/job-search" className="text-[#ff6b35] no-underline">
              /job-search
            </Link>{" "}
            show up here.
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
                      {r.name}
                    </h3>
                    <span
                      className="rounded px-2 py-0.5 text-xs font-semibold capitalize"
                      style={{
                        background: BADGE_BG[r.status] || "#f8f9fa",
                        color: BADGE_TEXT[r.status] || "#6c757d",
                      }}
                    >
                      {r.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600" style={{ margin: "0 0 8px" }}>
                    Applied for{" "}
                    <span className="font-medium text-[#1b254b]">{r.jobTitle}</span>{" "}
                    · {timeAgo(r.createdAt)}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    <a href={`mailto:${r.email}`} className="text-[#ff6b35] no-underline">
                      {r.email}
                    </a>
                    {r.phone ? (
                      <a href={`tel:${r.phone}`} className="text-[#ff6b35] no-underline">
                        {r.phone}
                      </a>
                    ) : null}
                    {r.resumeUrl ? (
                      <a
                        href={r.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#ff6b35] underline"
                      >
                        Resume →
                      </a>
                    ) : null}
                  </div>
                  {r.note ? (
                    <p className="mt-3 text-sm text-gray-600" style={{ padding: "12px 16px", background: "#f8f9fa", borderRadius: "4px", margin: 0 }}>
                      {r.note}
                    </p>
                  ) : null}
                </div>

                <form action={setApplicationStatus} style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <input type="hidden" name="id" value={r.id} />
                  <select
                    name="status"
                    defaultValue={r.status}
                    style={{
                      width: "auto",
                      height: "56px",
                      border: "1px solid #ddd",
                      borderRadius: "12px",
                      padding: "0 18px",
                      fontSize: "16px",
                      background: "#fff",
                    }}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="search-btn"
                    style={{ height: "56px", padding: "0 20px" }}
                  >
                    Update
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}