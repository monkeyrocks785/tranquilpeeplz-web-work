import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RefChrome } from "@/ref/ref-shell";
import { getJobBySlug, getAllJobSlugs, getOpenJobs } from "@/lib/jobs";
import type { Job } from "@/lib/db/schema";
import { formatSalary, formatExperience, formatDate } from "@/lib/utils";
import { ApplyForm } from "@/components/apply-form";
import { JsonLd, jobJsonLd, breadcrumbJsonLd } from "@/components/json-ld";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllJobSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return { title: "Job Not Found" };

  return {
    title: `${job.title} at ${job.companyName}`,
    description: job.summary,
    alternates: { canonical: `/jobs/${slug}` },
    openGraph: {
      type: "article",
      title: `${job.title} — ${job.companyName}`,
      description: job.summary,
      url: `/jobs/${slug}`,
    },
  };
}

export default function JobDetailPage({ params }: Props) {
  return (
    <RefChrome>
      <Suspense
        fallback={
          <div id="content" className="site-content">
            <div className="ast-container">
              <div className="job-list">
                <div className="job-card text-center text-sm text-gray-500 py-12">
                  Loading role…
                </div>
              </div>
            </div>
          </div>
        }
      >
        <JobDetail params={params} />
      </Suspense>
    </RefChrome>
  );
}

async function JobDetail({ params }: Props) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job || job.status !== "open") notFound();

  const related = (await getOpenJobs(3))
    .filter((j) => j.id !== job.id)
    .slice(0, 3);

  return <JobBody job={job} related={related} />;
}

function JobBody({ job, related }: { job: Job; related: Awaited<ReturnType<typeof getOpenJobs>> }) {
  const salaryRange = job.salaryMin || job.salaryMax ? formatSalary(job.salaryMin, job.salaryMax) : null;
  const experienceRange = formatExperience(job.experienceMin, job.experienceMax);

  return (
    <>
      <JsonLd data={jobJsonLd(job)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Job Search", path: "/job-search" },
          { name: job.title, path: `/jobs/${job.slug}` },
        ])}
      />
      <div id="content" className="site-content">
        <div className="ast-container">
          <div
            data-elementor-type="wp-page"
            data-elementor-id="0"
            className="elementor elementor-0"
          >
            <div
              data-id="job-detail-root"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-job-detail-root e-con-full e-flex e-con e-parent"
            >
              {/* Job Hero Section */}
              <div
                data-id="job-detail-hero"
                data-element_type="container"
                data-e-type="container"
                className="elementor-element elementor-element-job-detail-hero e-con-full e-flex e-con e-child"
              >
                <div
                  data-id="job-hero-widget"
                  data-element_type="widget"
                  data-e-type="widget"
                  data-widget_type="shortcode.default"
                  className="elementor-element elementor-element-job-hero-widget elementor-widget elementor-widget-shortcode"
                >
                  <div className="elementor-shortcode">
                    <div className="job-hero-modern">
                      <div className="job-hero-content">
                        <div className="job-hero-meta">
                          <span className="job-industry-tag">{job.industry}</span>
                          {job.featured && (
                            <span className="badge featured">Featured</span>
                          )}
                        </div>
                        <h1>{job.title}</h1>
                        <div className="job-hero-company">
                          <div className="company-info">
                            <p className="company-name">{job.companyName}</p>
                            <p className="company-location">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline-icon">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                              </svg>
                              {job.location}
                            </p>
                          </div>
                          <div className="job-meta-badges">
                            <span className="meta-badge" title="Work mode">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline-icon">
                                <path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10" />
                                <path d="M16 19h6" />
                                <path d="M19 22v-6" />
                                <circle cx="9" cy="19" r="2" />
                              </svg>
                              {job.workMode}
                            </span>
                            <span className="meta-badge" title="Employment type">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline-icon">
                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                <path d="M8 21h8M12 17v4" />
                              </svg>
                              {job.employmentType}
                            </span>
                            {salaryRange && (
                              <span className="meta-badge salary" title="Salary">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline-icon">
                                  <line x1="12" y1="1" x2="12" y2="23" />
                                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                </svg>
                                {salaryRange}
                              </span>
                            )}
                            <time className="meta-badge posted" dateTime={job.createdAt.toISOString()} title="Posted date">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline-icon">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <path d="M16 2v4M8 2v4M3 10h18" />
                              </svg>
                              Posted {formatDate(job.createdAt)}
                            </time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content + Apply Sidebar */}
              <div
                data-id="job-main-grid"
                data-element_type="container"
                data-e-type="container"
                className="elementor-element elementor-element-job-main-grid e-grid e-con-boxed e-con e-parent"
              >
                <div className="e-con-inner">
                  {/* Main Content */}
                  <div
                    data-id="job-content"
                    data-element_type="container"
                    data-e-type="container"
                    className="elementor-element elementor-element-job-content e-con-full e-flex e-con e-child"
                  >
                    <div className="job-card job-detail-card">
                      <div className="job-card-header">
                        <Link
                          href="/job-search"
                          className="back-link"
                          aria-label="Back to job search"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="back-icon">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                          </svg>
                          Back to Job Search
                        </Link>
                      </div>

                      {/* Quick Apply Bar */}
                      <div className="quick-apply-bar">
                        <div className="quick-apply-info">
                          <span className="quick-apply-label">Quick Apply</span>
                          <span className="quick-apply-desc">Takes 2 minutes — we&apos;ll review personally</span>
                        </div>
                        <Link href="#apply" className="quick-apply-btn">
                          Apply Now
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="arrow-icon">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>

                      {/* Summary */}
                      <p className="job-summary-lead">{job.summary}</p>

                      {/* About the Role */}
                      {job.description && (
                        <section className="job-section">
                          <h2 className="section-title">About the Role</h2>
                          <div className="section-content prose">
                            {job.description
                              .split(/\n{2,}/)
                              .filter(Boolean)
                              .map((p) => (
                                <p key={p.slice(0, 50)} className="leading-relaxed text-body">
                                  {p}
                                </p>
                              ))}
                          </div>
                        </section>
                      )}

                      {/* Responsibilities */}
                      {job.responsibilities.length > 0 && (
                        <section className="job-section">
                          <h2 className="section-title">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-icon">
                              <path d="M9 11l3 3L22 4" />
                              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
                            </svg>
                            Key Responsibilities
                          </h2>
                          <ul className="list-check-modern">
                            {job.responsibilities.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </section>
                      )}

                      {/* Requirements */}
                      {job.requirements.length > 0 && (
                        <section className="job-section">
                          <h2 className="section-title">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-icon">
                              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                              <path d="M22 4L12 14.01l-3-3" />
                            </svg>
                            Requirements
                          </h2>
                          <ul className="list-check-modern">
                            {job.requirements.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </section>
                      )}

                      {/* Skills */}
                      {job.skills.length > 0 && (
                        <section className="job-section">
                          <h2 className="section-title">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-icon">
                              <path d="M12 20h9" />
                              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                            </svg>
                            Skills & Technologies
                          </h2>
                          <div className="skills-cloud">
                            {job.skills.map((s) => (
                              <span key={s} className="skill-tag">
                                {s}
                              </span>
                            ))}
                          </div>
                        </section>
                      )}

                      {/* Job Facts / Snapshot */}
                      <section className="job-section job-facts-section">
                        <h2 className="section-title">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-icon">
                            <rect x="3" y="3" width="7" height="9" />
                            <rect x="14" y="3" width="7" height="5" />
                            <rect x="14" y="12" width="7" height="9" />
                            <rect x="3" y="16" width="7" height="5" />
                          </svg>
                          Job Snapshot
                        </h2>
                        <dl className="facts-grid">
                          <div className="fact-item">
                            <dt>Industry</dt>
                            <dd>{job.industry}</dd>
                          </div>
                          <div className="fact-item">
                            <dt>Location</dt>
                            <dd>{job.location}</dd>
                          </div>
                          <div className="fact-item">
                            <dt>Work Mode</dt>
                            <dd>{job.workMode}</dd>
                          </div>
                          <div className="fact-item">
                            <dt>Employment Type</dt>
                            <dd>{job.employmentType}</dd>
                          </div>
                          <div className="fact-item">
                            <dt>Experience</dt>
                            <dd>{experienceRange}</dd>
                          </div>
                          {salaryRange && (
                            <div className="fact-item">
                              <dt>Salary Range</dt>
                              <dd>{salaryRange}</dd>
                            </div>
                          )}
                          <div className="fact-item">
                            <dt>Openings</dt>
                            <dd>{job.openings}</dd>
                          </div>
                          <div className="fact-item">
                            <dt>Posted</dt>
                            <dd>
                              <time dateTime={job.createdAt.toISOString()}>
                                {formatDate(job.createdAt)}
                              </time>
                            </dd>
                          </div>
                        </dl>
                      </section>
                    </div>
                  </div>

                  {/* Apply Sidebar */}
                  <div
                    id="apply"
                    data-id="job-apply-sidebar"
                    data-element_type="container"
                    data-e-type="container"
                    className="elementor-element elementor-element-job-apply-sidebar e-con-full e-flex e-con e-child"
                  >
                    <div className="job-card job-apply-card sticky-sidebar">
                      <div className="apply-card-header">
                        <h2 className="apply-title">Apply for this role</h2>
                        <p className="apply-subtitle">
                          Our team reviews every application. If there&apos;s a fit,
                          we&apos;ll brief you before any client interview.
                        </p>
                      </div>

                      <div className="apply-card-body">
                        <ApplyForm jobId={job.id} jobTitle={job.title} />
                      </div>

                      <div className="apply-card-footer">
                        <p className="apply-note">
                          By applying, you agree to our <a href="/privacy-policy" className="underline">Privacy Policy</a> and allow us to share your profile with the hiring company.
                        </p>
                      </div>
                    </div>

                    {related.length > 0 && (
                      <div className="job-card job-related-card">
                        <h3 className="related-title">Similar Roles</h3>
                        <div className="related-list">
                          {related.map((r) => (
                            <Link key={r.id} href={`/jobs/${r.slug}`} className="related-card no-underline">
                              <span className="related-industry">{r.industry}</span>
                              <h4 className="related-role-title">{r.title}</h4>
                              <div className="related-meta">
                                <span>{r.companyName}</span>
                                <span>{r.location}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <Link href="/job-search" className="view-all-related">
                          View all {related.length + 1}+ similar roles
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="arrow-icon">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* CTA Band */}
              <div
                data-id="job-cta"
                data-element_type="container"
                data-e-type="container"
                className="elementor-element elementor-element-job-cta e-con-full e-flex e-con e-parent"
              >
                <div
                  data-id="cta-content"
                  data-element_type="widget"
                  data-e-type="widget"
                  data-widget_type="text-editor.default"
                  className="elementor-element elementor-element-cta-content elementor-widget elementor-widget-text-editor"
                >
                  <div className="job-card cta-card-modern">
                    <h2 className="cta-title">Looking for Something Else?</h2>
                    <p className="cta-text">
                      We recruit across industries and functions — tell us what you&apos;re after and we&apos;ll search on your behalf.
                    </p>
                    <div className="cta-actions">
                      <Link href="/job-search" className="cta-btn cta-btn-primary">
                        Browse All Jobs
                      </Link>
                      <Link href="/contact-us" className="cta-btn cta-btn-secondary">
                        Contact Us
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}