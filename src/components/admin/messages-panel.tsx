import { io } from "next/cache";
import { db } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { markMessageRead, deleteMessage } from "@/app/admin/actions";
import { timeAgo } from "@/lib/utils";

export async function MessagesPanel() {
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
    <div className="admin-panel">
      <div className="job-hero" style={{ padding: "20px 20px 30px" }}>
        <h1 style={{ fontSize: "48px", fontWeight: 600, color: "#1b254b", margin: 0 }}>
          Messages
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {rows.length} total · {unread} unread
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="job-card" style={{ textAlign: "center", padding: "40px 25px" }}>
          <h3 className="text-lg font-semibold text-[#1b254b] mb-2">No messages yet</h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Submissions from the{" "}
            <span className="text-[#ff6b35]">contact form</span> appear here.
          </p>
        </div>
      ) : (
        <div className="job-list" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
          {rows.map((r) => (
            <div key={r.id} className="job-card" style={{ padding: "25px", borderLeft: r.read ? "none" : "4px solid #ff6b35" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flexStart", gap: "16px" }}>
                <div style={{ flex: 1, minWidth: "280px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <h3 className="text-lg font-semibold text-[#1b254b]" style={{ margin: 0 }}>
                      {r.name}
                    </h3>
                    {!r.read ? (
                      <span className="rounded px-2 py-0.5 text-[11px] font-semibold uppercase text-white" style={{ background: "#ff6b35" }}>
                        New
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm text-gray-600" style={{ margin: "0 0 8px" }}>
                    {r.subject || "No subject"} · {timeAgo(r.createdAt)}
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
                  </div>
                </div>

                <div style={{ display: "flex", gap: "8px" }}>
                  {!r.read ? (
                    <form action={markMessageRead} style={{ display: "inline" }}>
                      <input type="hidden" name="id" value={r.id} />
                      <button
                        type="submit"
                        className="reset-btn"
                        style={{ padding: "10px 16px", fontSize: "14px", height: "auto" }}
                      >
                        Mark read
                      </button>
                    </form>
                  ) : null}
                  <form action={deleteMessage} style={{ display: "inline" }}>
                    <input type="hidden" name="id" value={r.id} />
                    <button
                      type="submit"
                      className="reset-btn"
                      style={{ padding: "10px 16px", fontSize: "14px", height: "auto", borderColor: "#dc2626", color: "#dc2626" }}
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-gray-600" style={{ paddingTop: "16px", borderTop: "1px solid #ddd", margin: 0 }}>
                {r.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}