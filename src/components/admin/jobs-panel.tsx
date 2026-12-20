import Link from "next/link";
import { io } from "next/cache";
import { db } from "@/lib/db";
import { jobs } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { approveJob, rejectJob, closeJob } from "@/app/admin/actions";
import { timeAgo } from "@/lib/utils";

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  open: "bg-success/10 text-success",
  closed: "bg-surface-soft text-muted",
};

export async function JobsPanel() {
  /* `timeAgo()` reads Date.now(); io() keeps that out of the prerendered
     shell (cookies() resolves during runtime prerender with Partial
     Prefetching, so Suspense alone isn't enough). */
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
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl">Jobs</h1>
          <p className="mt-1 text-sm text-muted">
            {rows.length} total · {open} live · {pending} awaiting review
          </p>
        </div>
        <Link href="/post-a-job" className="btn btn-outline !py-2.5">
          Open public form
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="card mt-6 p-10 text-center text-sm text-muted">
          No jobs yet. Submissions from{" "}
          <Link href="/post-a-job" className="text-primary">
            /post-a-job
          </Link>{" "}
          appear here for review.
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-surface-soft text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Posted</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={r.id} className="align-top">
                  <td className="px-4 py-3">
                    <Link
                      href={`/jobs/${r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      className="font-medium text-heading hover:text-primary"
                    >
                      {r.title}
                    </Link>
                    {r.contactEmail ? (
                      <p className="mt-0.5 text-xs text-muted">
                        {r.contactName} · {r.contactEmail}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-body">{r.companyName}</td>
                  <td className="px-4 py-3 text-body">{r.location}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold capitalize ${STATUS_STYLE[r.status] ?? ""}`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {timeAgo(r.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      {r.status !== "open" ? (
                        <form action={approveJob}>
                          <input type="hidden" name="id" value={r.id} />
                          <button
                            type="submit"
                            className="rounded bg-primary px-2.5 py-1 text-xs font-medium text-white hover:bg-primary-dark"
                          >
                            Approve
                          </button>
                        </form>
                      ) : (
                        <form action={closeJob}>
                          <input type="hidden" name="id" value={r.id} />
                          <button
                            type="submit"
                            className="rounded border border-border px-2.5 py-1 text-xs font-medium text-body hover:border-heading"
                          >
                            Take down
                          </button>
                        </form>
                      )}
                      {r.status === "pending" ? (
                        <form action={rejectJob}>
                          <input type="hidden" name="id" value={r.id} />
                          <button
                            type="submit"
                            className="rounded border border-danger/40 px-2.5 py-1 text-xs font-medium text-danger hover:bg-danger hover:text-white"
                          >
                            Reject
                          </button>
                        </form>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4 text-xs text-muted">
        Approved roles go live on{" "}
        <Link href="/job-search" className="text-primary">
          /job-search
        </Link>{" "}
        immediately.
      </p>
    </div>
  );
}
