import Link from "next/link";
import { db } from "@/lib/db";
import { blogPosts } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { togglePostPublished, deletePost } from "@/app/admin/actions";
import { PostEditor } from "@/components/admin/post-editor";
import { formatDate } from "@/lib/utils";

export async function BlogPanel() {
  let rows: Array<{
    id: string;
    slug: string;
    title: string;
    category: string;
    published: boolean;
    publishedAt: Date | null;
    createdAt: Date;
  }> = [];

  try {
    rows = await db
      .select({
        id: blogPosts.id,
        slug: blogPosts.slug,
        title: blogPosts.title,
        category: blogPosts.category,
        published: blogPosts.published,
        publishedAt: blogPosts.publishedAt,
        createdAt: blogPosts.createdAt,
      })
      .from(blogPosts)
      .orderBy(desc(blogPosts.createdAt))
      .limit(200);
  } catch {
    rows = [];
  }

  return (
    <div className="admin-panel">
      <div className="job-hero" style={{ padding: "20px 20px 30px" }}>
        <h1 style={{ fontSize: "48px", fontWeight: 600, color: "#1b254b", margin: 0 }}>
          Blog
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {rows.length} posts · {rows.filter((r) => r.published).length} published
        </p>
      </div>

      {/* Editor */}
      <div className="job-search-form" style={{ margin: "0 0 30px", maxWidth: "800px" }}>
        <PostEditor />
      </div>

      {/* List */}
      {rows.length === 0 ? (
        <div className="job-card" style={{ textAlign: "center", padding: "40px 25px" }}>
          <h3 className="text-lg font-semibold text-[#1b254b] mb-2">No posts yet</h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Use the editor above to write your first one.
          </p>
        </div>
      ) : (
        <div className="job-list" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
          {rows.map((r) => (
            <div key={r.id} className="job-card" style={{ padding: "25px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flexStart", gap: "16px" }}>
                <div style={{ flex: 1, minWidth: "280px" }}>
                  <h3 className="text-lg font-semibold text-[#1b254b]" style={{ margin: "0 0 4px" }}>
                    <Link href={`/blog/${r.slug}`} className="no-underline text-[#1b254b] hover:text-[#ff6b35]">
                      {r.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-gray-500" style={{ margin: 0 }}>
                    /blog/{r.slug} · {r.category}
                  </p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                  <span
                    className="rounded px-2 py-0.5 text-xs font-semibold"
                    style={{
                      background: r.published ? "#d4edda" : "#fff3cd",
                      color: r.published ? "#155724" : "#856404",
                    }}
                  >
                    {r.published ? "Published" : "Draft"}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDate(r.publishedAt ?? r.createdAt)}
                  </span>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <form action={togglePostPublished} style={{ display: "inline" }}>
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="published" value={String(r.published)} />
                      <button
                        type="submit"
                        className={r.published ? "reset-btn" : "search-btn"}
                        style={{ padding: "10px 16px", fontSize: "14px", height: "auto" }}
                      >
                        {r.published ? "Unpublish" : "Publish"}
                      </button>
                    </form>
                    <form action={deletePost} style={{ display: "inline" }}>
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
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}