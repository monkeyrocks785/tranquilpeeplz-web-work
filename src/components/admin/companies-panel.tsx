import { io } from "next/cache";
import { db } from "@/lib/db";
import { companies, jobs } from "@/lib/db/schema";
import { asc, count, eq } from "drizzle-orm";
import { renameCompany, deleteCompany } from "@/app/admin/actions";

/**
 * Companies tab: every company on the board with its live/pending job count.
 * Rename updates the denormalised jobs.company_name too (see renameCompany);
 * delete is only offered when no jobs reference the row.
 */
export async function CompaniesPanel() {
  await io();

  let rows: Array<{ id: string; name: string; website: string | null; jobCount: number }> = [];

  try {
    rows = await db
      .select({
        id: companies.id,
        name: companies.name,
        website: companies.website,
        jobCount: count(jobs.id),
      })
      .from(companies)
      .leftJoin(jobs, eq(jobs.companyId, companies.id))
      .groupBy(companies.id)
      .orderBy(asc(companies.name));
  } catch {
    rows = [];
  }

  return (
    <div className="admin-panel">
      <div className="job-hero" style={{ padding: "20px 20px 30px" }}>
        <h1 style={{ fontSize: "48px", fontWeight: 600, color: "#1b254b", margin: 0 }}>
          Companies
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {rows.length} companies hiring through the board
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="job-card" style={{ textAlign: "center", padding: "40px 25px" }}>
          <h3 className="text-lg font-semibold text-[#1b254b] mb-2">No companies yet</h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Companies are created automatically when a job is approved.
          </p>
        </div>
      ) : (
        <div className="job-list" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
          {rows.map((r) => (
            <div key={r.id} className="job-card" style={{ padding: "25px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div style={{ flex: 1, minWidth: "min(260px, 100%)" }}>
                  <h3 className="text-lg font-semibold text-[#1b254b]" style={{ margin: "0 0 6px" }}>
                    {r.name}
                  </h3>
                  <p className="text-sm text-gray-600" style={{ margin: 0 }}>
                    {r.jobCount} {r.jobCount === 1 ? "job" : "jobs"} posted
                    {r.website ? <> · {r.website}</> : null}
                  </p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                  <form action={renameCompany} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <input type="hidden" name="id" value={r.id} />
                    <input
                      type="text"
                      name="name"
                      defaultValue={r.name}
                      required
                      minLength={2}
                      maxLength={160}
                      style={{
                        height: "40px",
                        padding: "0 12px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        fontSize: "14px",
                        minWidth: "0",
                        width: "200px",
                        boxSizing: "border-box",
                        fontFamily: "inherit",
                      }}
                    />
                    <button
                      type="submit"
                      className="search-btn"
                      style={{ padding: "10px 16px", fontSize: "14px", height: "auto" }}
                    >
                      Rename
                    </button>
                  </form>

                  <form action={deleteCompany} style={{ display: "inline" }}>
                    <input type="hidden" name="id" value={r.id} />
                    <button
                      type="submit"
                      className="reset-btn"
                      disabled={r.jobCount > 0}
                      title={r.jobCount > 0 ? "Remove this company's jobs first" : "Delete company"}
                      style={{
                        padding: "10px 16px",
                        fontSize: "14px",
                        height: "auto",
                        borderColor: "#dc2626",
                        color: "#dc2626",
                        opacity: r.jobCount > 0 ? 0.45 : 1,
                        cursor: r.jobCount > 0 ? "not-allowed" : "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-6 text-xs text-gray-600" style={{ textAlign: "center" }}>
        Renaming updates every job posting that references this company.
      </p>
    </div>
  );
}
