import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RefChrome } from "@/ref/ref-shell";
import { isAdmin } from "@/lib/admin";
import { AdminLogin } from "@/components/admin-login";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  /* The session cookie is read at request time — stream behind Suspense so
     the rest of the route can still prerender. */
  return (
    <RefChrome>
      <Suspense
        fallback={
          <div className="container-site max-w-md py-20 text-center text-sm text-muted">
            Checking session…
          </div>
        }
      >
        <AdminGate />
      </Suspense>
    </RefChrome>
  );
}

async function AdminGate() {
  if (await isAdmin()) redirect("/admin/dashboard");

  return (
    <section className="section-pad">
      <div className="container-site max-w-md">
        <div className="card p-8">
          <span className="eyebrow mb-2">Tranquil Peeplz</span>
          <h1 className="text-2xl">Admin Sign In</h1>
          <p className="mt-2 text-sm text-muted">
            Enter the admin passcode to manage jobs, posts and messages.
          </p>
          <div className="mt-6">
            <AdminLogin />
          </div>
        </div>
      </div>
    </section>
  );
}
