import { io } from "next/cache";
import { db } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { markMessageRead, deleteMessage } from "@/app/admin/actions";
import { timeAgo } from "@/lib/utils";

export async function MessagesPanel() {
  /* Keeps the `timeAgo()` read out of the prerender — see jobs-panel. */
  await io();

  let rows: Array<{
    id: string;
    name: string;
    email: string;
    phone: string | null;
    subject: string | null;
    message: string;
    read: boolean;
    createdAt: Date;
  }> = [];

  try {
    rows = await db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt))
      .limit(200);
  } catch {
    rows = [];
  }

  const unread = rows.filter((r) => !r.read).length;

  return (
    <div>
      <h1 className="text-2xl">Messages</h1>
      <p className="mt-1 text-sm text-muted">
        {rows.length} total · {unread} unread
      </p>

      {rows.length === 0 ? (
        <div className="card mt-6 p-10 text-center text-sm text-muted">
          No messages yet. Submissions from the{" "}
          <span className="text-primary">contact form</span> appear here.
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((r) => (
            <li
              key={r.id}
              className={`card p-6 ${r.read ? "" : "border-l-4 border-l-primary"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg">{r.name}</h2>
                    {!r.read ? (
                      <span className="rounded bg-primary px-2 py-0.5 text-[11px] font-semibold uppercase text-white">
                        New
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {r.subject || "No subject"} · {timeAgo(r.createdAt)}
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
                  </div>
                </div>

                <div className="flex gap-2">
                  {!r.read ? (
                    <form action={markMessageRead}>
                      <input type="hidden" name="id" value={r.id} />
                      <button
                        type="submit"
                        className="rounded border border-border px-3 py-1.5 text-xs font-medium text-body hover:border-heading"
                      >
                        Mark read
                      </button>
                    </form>
                  ) : null}
                  <form action={deleteMessage}>
                    <input type="hidden" name="id" value={r.id} />
                    <button
                      type="submit"
                      className="rounded border border-danger/40 px-3 py-1.5 text-xs font-medium text-danger hover:bg-danger hover:text-white"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line border-t border-border pt-4 text-sm leading-relaxed text-body">
                {r.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
