import { Suspense } from "react";
import type { Metadata } from "next";
import { RefChrome } from "@/ref/ref-shell";
import { PostJobForm } from "@/components/post-job-form";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Post a Job",
  description:
    "Post your job opening on Tranquil Peeplz. Submissions are reviewed by our team before going live on the board.",
  alternates: { canonical: "/post-a-job" },
};

export default function PostAJobPage() {
  return (
    <RefChrome>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Post a Job", path: "/post-a-job" },
        ])}
      />
      <Suspense
        fallback={
          <div id="content" className="site-content">
            <div className="ast-container">
              <div className="job-list">
                <div className="job-card text-center text-sm text-gray-500">
                  Loading form…
                </div>
              </div>
            </div>
          </div>
        }
      >
        <Results />
      </Suspense>
    </RefChrome>
  );
}

async function Results() {
  return (
    <div id="content" className="site-content">
      <div className="ast-container">
        <div
          data-elementor-type="wp-page"
          data-elementor-id="0"
          className="elementor elementor-0"
        >
          <div
            data-id="post-a-job-root"
            data-element_type="container"
            data-e-type="container"
            className="elementor-element elementor-element-post-a-job-root e-con-full e-flex e-con e-parent"
          >
            <div
              data-id="job-hero-wrapper"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-job-hero-wrapper e-con-full e-flex e-con e-child"
            >
              <div
                data-id="job-hero"
                data-element_type="widget"
                data-e-type="widget"
                data-widget_type="shortcode.default"
                className="elementor-element elementor-element-job-hero elementor-widget elementor-widget-shortcode"
              >
                <div className="elementor-shortcode">
                  <div className="job-hero">
                    <h1>
                      Post a <span>Job</span>
                    </h1>
                  </div>

                  <form method="POST" action="/post-a-job" className="job-search-form">
                    <PostJobForm />
                  </form>
                </div>
              </div>
            </div>

            <div
              data-id="perks-wrapper"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-perks-wrapper e-grid e-con-boxed e-con e-parent"
            >
              <div className="e-con-inner">
                <div
                  data-id="perks-title"
                  data-element_type="widget"
                  data-e-type="widget"
                  data-widget_type="heading.default"
                  className="elementor-element elementor-element-perks-title elementor-widget elementor-widget-heading"
                >
                  <h2 className="elementor-heading-title elementor-size-default">
                    Why post with Tranquil Peeplz
                  </h2>
                </div>
                <div className="job-list perks-grid">
                  <div className="job-card perk-card">
                    <h3 className="text-lg font-semibold text-[#1b254b]">
                      Reviewed, not automated
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-gray-600">
                      A recruiter reads every submission before it goes live — so
                      the board stays trustworthy for candidates.
                    </p>
                  </div>
                  <div className="job-card perk-card">
                    <h3 className="text-lg font-semibold text-[#1b254b]">
                      Reach that fits
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-gray-600">
                      Your role is matched against our active candidate database
                      and shared with relevant shortlists.
                    </p>
                  </div>
                  <div className="job-card perk-card">
                    <h3 className="text-lg font-semibold text-[#1b254b]">
                      Free to post
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-gray-600">
                      Publishing an opening on our board costs nothing. Hiring
                      support is available if you want it.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-id="contact-cta-wrapper"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-contact-cta-wrapper e-con-full e-flex e-con e-parent"
            >
              <div
                data-id="contact-cta"
                data-element_type="widget"
                data-e-type="widget"
                data-widget_type="text-editor.default"
                className="elementor-element elementor-element-contact-cta elementor-widget elementor-widget-text-editor"
              >
                <div className="job-card contact-cta-card">
                  <h3 className="text-lg font-semibold text-[#1b254b] mb-3">
                    Prefer to talk?
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    Call us on{" "}
                    <a
                      href="tel:+918049793366"
                      className="font-medium text-[#ff6b35] no-underline"
                    >
                      +91 80 4979 3366
                    </a>{" "}
                    or email{" "}
                    <a
                      href="mailto:contact@tranquilpeeplz.com"
                      className="font-medium text-[#ff6b35] no-underline"
                    >
                      contact@tranquilpeeplz.com
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}