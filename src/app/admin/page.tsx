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
  return (
    <RefChrome>
      <Suspense
        fallback={
          <div id="content" className="site-content">
            <div className="ast-container">
              <div className="job-list">
                <div className="job-card text-center text-sm text-gray-500">
                  Checking session…
                </div>
              </div>
            </div>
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
    <div id="content" className="site-content">
      <div className="ast-container">
        <div
          data-elementor-type="wp-page"
          data-elementor-id="0"
          className="elementor elementor-0"
        >
          <div
            data-id="admin-root"
            data-element_type="container"
            data-e-type="container"
            className="elementor-element elementor-element-admin-root e-con-full e-flex e-con e-parent"
          >
            <div
              data-id="admin-hero"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-admin-hero e-con-full e-flex e-con e-child"
            >
              <div
                data-id="admin-hero-widget"
                data-element_type="widget"
                data-e-type="widget"
                data-widget_type="shortcode.default"
                className="elementor-element elementor-element-admin-hero-widget elementor-widget elementor-widget-shortcode"
              >
                <div className="elementor-shortcode">
                  <div className="job-hero" style={{ textAlign: "center" }}>
                    <h1 style={{ fontSize: "48px", fontWeight: 600, color: "#1b254b", margin: 0 }}>
                      Admin <span style={{ color: "#ff6b35" }}>Sign In</span>
                    </h1>
                    <p className="mt-4 text-sm text-gray-600">
                      Enter the admin passcode to manage jobs, posts and messages.
                    </p>
                  </div>

                  <div className="job-search-form" style={{ maxWidth: "400px", margin: "40px auto" }}>
                    <AdminLogin />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}