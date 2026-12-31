import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { RefChrome } from "@/ref/ref-shell";
import { isAdmin } from "@/lib/admin";
import { AdminNav, type AdminTab } from "@/components/admin-nav";
import { JobsPanel } from "@/components/admin/jobs-panel";
import { CompaniesPanel } from "@/components/admin/companies-panel";
import { ApplicationsPanel } from "@/components/admin/applications-panel";
import { MessagesPanel } from "@/components/admin/messages-panel";
import { BlogPanel } from "@/components/admin/blog-panel";
import { EmailPanel } from "@/components/admin/email-panel";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

const TABS: AdminTab[] = ["jobs", "companies", "applications", "messages", "email", "blog"];

interface Props {
  searchParams: Promise<{ tab?: string }>;
}

export default function DashboardPage({ searchParams }: Props) {
  return (
    <RefChrome>
      <Suspense
        fallback={
          <div id="content" className="site-content">
            <div className="ast-container">
              <div className="job-list">
                <div className="job-card text-center text-sm text-gray-500">
                  Loading dashboard…
                </div>
              </div>
            </div>
          </div>
        }
      >
        <Shell searchParams={searchParams} />
      </Suspense>
    </RefChrome>
  );
}

async function Shell({ searchParams }: Props) {
  if (!(await isAdmin())) redirect("/admin");

  const sp = await searchParams;
  const tab = TABS.includes(sp.tab as AdminTab) ? (sp.tab as AdminTab) : "jobs";

  const { db } = await import("@/lib/db");
  const { contactMessages } = await import("@/lib/db/schema");
  const { eq } = await import("drizzle-orm");

  let unread = 0;
  try {
    const rows = await db
      .select({ id: contactMessages.id })
      .from(contactMessages)
      .where(eq(contactMessages.read, false));
    unread = rows.length;
  } catch {
    unread = 0;
  }

  return (
    <div id="content" className="site-content">
      <div className="ast-container">
        <div
          data-elementor-type="wp-page"
          data-elementor-id="0"
          className="elementor elementor-0"
        >
          <div
            data-id="admin-dashboard-root"
            data-element_type="container"
            data-e-type="container"
            className="elementor-element elementor-element-admin-dashboard-root e-con-full e-flex e-con e-parent"
          >
            <AdminNav active={tab} unread={unread} />

            <div
              data-id="admin-content"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-admin-content e-grid e-con-boxed e-con e-parent"
            >
              <div className="e-con-inner" style={{ padding: "40px 0" }}>
                {tab === "jobs" ? <JobsPanel /> : null}
                {tab === "companies" ? <CompaniesPanel /> : null}
                {tab === "applications" ? <ApplicationsPanel /> : null}
                {tab === "messages" ? <MessagesPanel /> : null}
                {tab === "email" ? <EmailPanel /> : null}
                {tab === "blog" ? <BlogPanel /> : null}
              </div>
            </div>

            <div
              data-id="admin-footer"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-admin-footer e-con-full e-flex e-con e-parent"
            >
              <div
                data-id="admin-footer-text"
                data-element_type="widget"
                data-e-type="widget"
                data-widget_type="text-editor.default"
                className="elementor-element elementor-element-admin-footer-text elementor-widget elementor-widget-text-editor"
              >
                <p style={{ fontSize: "14px", color: "#64748b", textAlign: "center" }}>
                  Need a hand?{" "}
                  <Link href="/contact-us" style={{ color: "#ff6b35", fontWeight: 500, textDecoration: "none" }}>
                    Contact support
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}