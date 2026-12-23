import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { RefChrome } from "@/ref/ref-shell";
import { isAdmin } from "@/lib/admin";
import { AdminNav, type AdminTab } from "@/components/admin-nav";
import { JobsPanel } from "@/components/admin/jobs-panel";
import { ApplicationsPanel } from "@/components/admin/applications-panel";
import { MessagesPanel } from "@/components/admin/messages-panel";
import { BlogPanel } from "@/components/admin/blog-panel";
import { EmailPanel } from "@/components/admin/email-panel";

const TABS: AdminTab[] = ["jobs", "applications", "messages", "email", "blog"];

interface Props {
  searchParams: Promise<{ tab?: string }>;
}

export default function DashboardPage({ searchParams }: Props) {
  /* Cookie + searchParams reads are request-time; stream behind Suspense. */
  return (
    <RefChrome>
      <Suspense
        fallback={
          <div className="container-site py-20 text-center text-sm text-muted">
            Loading dashboard…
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
    <>
      <AdminNav active={tab} unread={unread} />

      <section className="py-10">
        <div className="container-site">
          {tab === "jobs" ? <JobsPanel /> : null}
          {tab === "applications" ? <ApplicationsPanel /> : null}
          {tab === "messages" ? <MessagesPanel /> : null}
          {tab === "email" ? <EmailPanel /> : null}
          {tab === "blog" ? <BlogPanel /> : null}
        </div>
      </section>

      <div className="container-site pb-10 text-sm text-muted">
        Need a hand?{" "}
        <Link href="/contact-us" className="text-primary">
          Contact support
        </Link>
        .
      </div>
    </>
  );
}
