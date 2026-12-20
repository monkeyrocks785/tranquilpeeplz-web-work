import Link from "next/link";
import { io } from "next/cache";
import { db } from "@/lib/db";
import { applications, jobs } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { setApplicationStatus } from "@/app/admin/actions";
import { timeAgo } from "@/lib/utils";

const STATUSES = ["applied", "reviewing", "interview", "offered", "rejected"];

const BADGE: Record<string, string> = {
  applied: "bg-surface-soft text-muted",
  reviewing: "bg-amber-100 text-amber-800",
  interview: "bg-primary-soft text-primary",
  offered: "bg-success/10 text-success",
  rejected: "bg-danger/10 text-danger",
};

export async function ApplicationsPanel() {
  /* Keeps the `timeAgo()` read out of the prerender — see jobs-panel. */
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
    <div>
      <h1 className="text-2xl">Applications</h1>
      <p className="mt-1 text-sm text-muted">{rows.length} received</p>

      {rows.length === 0 ? (
        <div className="card mt-6 p-10 text-center text-sm text-muted">
          No applications yet. Candidates applying via{" "}
          <Link href="/job-search" className="text-primary">
            /job-search
          </Link>{" "}
          show up here.
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((r) => (
            <li key={r.id} className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg">{r.name}</h2>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold capitalize ${BADGE[r.status] ?? ""}`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    Applied for{" "}
                    <span className="font-medium text-body">{r.jobTitle}</span> ·{" "}
                    {timeAgo(r.createdAt)}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    <a href={`mailto:${r.email}`} className="text-primary">
                      {r.email}
                    </a>
                    {r.phone ? (
                      <a href={`tel:${r.phone}`} className="text-primary">
                        {r.phone}
                      </a>
                    ) : null}
                    {r.resumeUrl ? (
                      <a
                        href={r.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary underline"
                      >
                        Resume ↗
                      </a>
                    ) : null}
                  </div>
                  {r.note ? (
                    <p className="mt-3 rounded bg-surface-soft px-4 py-3 text-sm text-body">
                      {r.note}
                    </p>
                  ) : null}
                </div>

                <form action={setApplicationStatus} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={r.id} />
                  <select name="status" defaultValue={r.status} className="field !w-auto !py-2">
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="rounded bg-heading px-3 py-2 text-xs font-medium text-white hover:bg-slate-900"
                  >
                    Update
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
