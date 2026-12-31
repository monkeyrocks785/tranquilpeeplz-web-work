"use client";

import Link from "next/link";
import { logout } from "@/app/admin/actions";

const TABS = [
  { key: "jobs", label: "Jobs" },
  { key: "companies", label: "Companies" },
  { key: "applications", label: "Applications" },
  { key: "messages", label: "Messages" },
  { key: "email", label: "Email log" },
  { key: "blog", label: "Blog" },
] as const;

export type AdminTab = (typeof TABS)[number]["key"];

export function AdminNav({ active, unread }: { active: AdminTab; unread: number }) {
  return (
    <div className="admin-nav" style={{ borderBottom: "1px solid #ddd", background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 20px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
          <span style={{ fontWeight: 600, fontSize: "14px", color: "#1b254b" }}>Admin</span>
          {TABS.map((t) => (
            <Link
              key={t.key}
              href={`/admin/dashboard?tab=${t.key}`}
              style={{
                padding: "8px 16px",
                fontSize: "13px",
                fontWeight: 500,
                borderRadius: "4px",
                textDecoration: "none",
                color: active === t.key ? "#fff" : "#334155",
                background: active === t.key ? "#ff6b35" : "transparent",
                border: active === t.key ? "none" : "1px solid #ddd",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (active !== t.key) {
                  e.currentTarget.style.background = "#f5f5f5";
                  e.currentTarget.style.color = "#ff6b35";
                }
              }}
              onMouseLeave={(e) => {
                if (active !== t.key) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#334155";
                }
              }}
            >
              {t.label}
              {t.key === "messages" && unread > 0 ? (
                <span style={{ marginLeft: "6px", padding: "2px 6px", fontSize: "10px", fontWeight: 600, borderRadius: "9999px", background: "#dc2626", color: "#fff" }}>
                  {unread}
                </span>
              ) : null}
            </Link>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Link
            href="/"
            style={{
              fontSize: "13px",
              color: "#64748b",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#ff6b35"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#64748b"; }}
          >
            View site →
          </Link>
          <form action={logout}>
            <button
              type="submit"
              style={{
                padding: "8px 16px",
                fontSize: "13px",
                fontWeight: 500,
                color: "#334155",
                background: "#fff",
                border: "1px solid #ddd",
                borderRadius: "4px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#dc2626"; e.currentTarget.style.color = "#dc2626"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#ddd"; e.currentTarget.style.color = "#334155"; }}
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}