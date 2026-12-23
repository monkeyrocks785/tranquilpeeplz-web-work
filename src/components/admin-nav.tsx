import Link from "next/link";
import { logout } from "@/app/admin/actions";

const TABS = [
  { key: "jobs", label: "Jobs" },
  { key: "applications", label: "Applications" },
  { key: "messages", label: "Messages" },
  { key: "email", label: "Email log" },
  { key: "blog", label: "Blog" },
] as const;

export type AdminTab = (typeof TABS)[number]["key"];

export function AdminNav({ active, unread }: { active: AdminTab; unread: number }) {
  return (
    <div className="border-b border-border bg-surface">
      <div className="container-site flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-3 text-sm font-semibold text-heading">Admin</span>
          {TABS.map((t) => (
            <Link
              key={t.key}
              href={`/admin/dashboard?tab=${t.key}`}
              className={
                active === t.key
                  ? "rounded bg-primary px-3.5 py-1.5 text-sm font-medium text-white"
                  : "rounded px-3.5 py-1.5 text-sm font-medium text-body transition hover:bg-surface-soft hover:text-primary"
              }
            >
              {t.label}
              {t.key === "messages" && unread > 0 ? (
                <span className="ml-1.5 rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {unread}
                </span>
              ) : null}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/" className="text-sm text-muted hover:text-primary">
            View site ↗
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="rounded border border-border px-3.5 py-1.5 text-sm font-medium text-body transition hover:border-danger hover:text-danger"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
