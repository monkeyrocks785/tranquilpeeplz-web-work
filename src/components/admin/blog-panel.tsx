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
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl">Blog</h1>
          <p className="mt-1 text-sm text-muted">
            {rows.length} posts · {rows.filter((r) => r.published).length} published
          </p>
        </div>
      </div>

      {/* Editor */}
      <div className="mt-8">
        <PostEditor />
      </div>

      {/* List */}
      {rows.length === 0 ? (
        <div className="card mt-8 p-10 text-center text-sm text-muted">
          No posts yet — use the editor above to write your first one.
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-surface-soft text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3">
                    <Link
                      href={`/blog/${r.slug}`}
                      className="font-medium text-heading hover:text-primary"
                    >
                      {r.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">/blog/{r.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-body">{r.category}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${r.published ? "bg-success/10 text-success" : "bg-amber-100 text-amber-800"}`}
                    >
                      {r.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {formatDate(r.publishedAt ?? r.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <form action={togglePostPublished}>
                        <input type="hidden" name="id" value={r.id} />
                        <input
                          type="hidden"
                          name="published"
                          value={String(r.published)}
                        />
                        <button
                          type="submit"
                          className="rounded border border-border px-2.5 py-1 text-xs font-medium text-body hover:border-heading"
                        >
                          {r.published ? "Unpublish" : "Publish"}
                        </button>
                      </form>
                      <form action={deletePost}>
                        <input type="hidden" name="id" value={r.id} />
                        <button
                          type="submit"
                          className="rounded border border-danger/40 px-2.5 py-1 text-xs font-medium text-danger hover:bg-danger hover:text-white"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
