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
                <div className="job-card text-center text-sm text-gray-500">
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
            {/* Job Hero */}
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
                  <div className="job-hero">
                    <div className="job-hero-meta">
                      <span className="text-xs font-medium uppercase tracking-wide" style={{ color: "#ff6b35" }}>
                        {job.industry}
                      </span>
                      {job.featured ? (
                        <span className="rounded bg-[#ff6b35] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                          Featured
                        </span>
                      ) : null}
                    </div>
                    <h1>{job.title}</h1>
                    <div className="job-hero-company">
                      <p className="text-lg text-body">{job.companyName}</p>
                      <p className="text-sm text-gray-600">
                        {job.location} · {job.workMode} · {job.employmentType} · Posted{" "}
                        <time dateTime={job.createdAt.toISOString()}>
                          {formatDate(job.createdAt)}
                        </time>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main content + apply sidebar */}
            <div
              data-id="job-main-grid"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-job-main-grid e-grid e-con-boxed e-con e-parent"
            >
              <div className="e-con-inner">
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
                        className="text-sm font-medium text-[#046bd2] hover:underline"
                      >
                        ← Back to job search
                      </Link>
                    </div>

                    <p className="lead">{job.summary}</p>

                    {job.description ? (
                      <>
                        <h2 className="mt-8 text-xl">About the Role</h2>
                        <div className="mt-4 space-y-4">
                          {job.description
                            .split(/\n{2,}/)
                            .filter(Boolean)
                            .map((p) => (
                              <p key={p.slice(0, 50)} className="leading-relaxed text-body">
                                {p}
                              </p>
                            ))}
                        </div>
                      </>
                    ) : null}

                    {job.responsibilities.length > 0 ? (
                      <>
                        <h2 className="mt-8 text-xl">Responsibilities</h2>
                        <ul className="list-check mt-4">
                          {job.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}

                    {job.requirements.length > 0 ? (
                      <>
                        <h2 className="mt-8 text-xl">Requirements</h2>
                        <ul className="list-check mt-4">
                          {job.requirements.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}

                    {job.skills.length > 0 ? (
                      <>
                        <h2 className="mt-8 text-xl">Skills</h2>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {job.skills.map((s) => (
                            <span
                              key={s}
                              className="rounded-full border border-[#ddd] bg-[#f5f5f5] px-4 py-1.5 text-sm text-gray-600"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </>
                    ) : null}

                    {/* Quick facts */}
                    <div className="mt-10 job-facts">
                      <h2 className="text-lg">Job Snapshot</h2>
                      <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                        <div className="flex justify-between gap-4 border-b border-[#ddd] pb-2">
                          <dt className="text-gray-600">Industry</dt>
                          <dd className="font-medium capitalize text-[#1b254b]">{job.industry}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-[#ddd] pb-2">
                          <dt className="text-gray-600">Location</dt>
                          <dd className="font-medium capitalize text-[#1b254b]">{job.location}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-[#ddd] pb-2">
                          <dt className="text-gray-600">Work mode</dt>
                          <dd className="font-medium capitalize text-[#1b254b]">{job.workMode}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-[#ddd] pb-2">
                          <dt className="text-gray-600">Employment type</dt>
                          <dd className="font-medium capitalize text-[#1b254b]">{job.employmentType}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-[#ddd] pb-2">
                          <dt className="text-gray-600">Experience</dt>
                          <dd className="font-medium capitalize text-[#1b254b]">{formatExperience(job.experienceMin, job.experienceMax)}</dd>
                        </div>
                        {job.salaryMin || job.salaryMax ? (
                          <div className="flex justify-between gap-4 border-b border-[#ddd] pb-2">
                            <dt className="text-gray-600">Salary</dt>
                            <dd className="font-medium text-[#1b254b]">{formatSalary(job.salaryMin, job.salaryMax)}</dd>
                          </div>
                        ) : null}
                        <div className="flex justify-between gap-4 border-b border-[#ddd] pb-2">
                          <dt className="text-gray-600">Openings</dt>
                          <dd className="font-medium text-[#1b254b]">{job.openings}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-[#ddd] pb-2">
                          <dt className="text-gray-600">Posted</dt>
                          <dd className="font-medium text-[#1b254b]">
                            <time dateTime={job.createdAt.toISOString()}>
                              {formatDate(job.createdAt)}
                            </time>
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>

                {/* Apply sidebar */}
                <div
                  id="apply"
                  data-id="job-apply-sidebar"
                  data-element_type="container"
                  data-e-type="container"
                  className="elementor-element elementor-element-job-apply-sidebar e-con-full e-flex e-con e-child"
                >
                  <div className="job-card job-apply-card">
                    <h2 className="text-xl">Apply for this role</h2>
                    <p className="mt-2 text-sm text-gray-600">
                      Our team reviews every application. If there&apos;s a fit,
                      we&apos;ll brief you before any client interview.
                    </p>
                    <div className="mt-6">
                      <ApplyForm jobId={job.id} jobTitle={job.title} />
                    </div>
                  </div>

                  <div className="mt-5 job-card job-browse-card">
                    <p className="text-sm text-gray-600">
                      Want to see similar roles?{" "}
                      <Link href="/job-search" className="font-medium text-[#ff6b35] no-underline">
                        Browse the job board
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Related jobs */}
            {related.length > 0 ? (
              <div
                data-id="job-related"
                data-element_type="container"
                data-e-type="container"
                className="elementor-element elementor-element-job-related e-grid e-con-boxed e-con e-parent"
              >
                <div className="e-con-inner">
                  <div
                    data-id="related-title"
                    data-element_type="widget"
                    data-e-type="widget"
                    data-widget_type="heading.default"
                    className="elementor-element elementor-element-related-title elementor-widget elementor-widget-heading"
                  >
                    <h2 className="elementor-heading-title elementor-size-default">
                      Similar Roles
                    </h2>
                  </div>
                  <div className="job-list related-grid">
                    {related.map((r) => (
                      <Link key={r.id} href={`/jobs/${r.slug}`} className="job-card related-card no-underline">
                        <span className="text-xs font-medium uppercase tracking-wide" style={{ color: "#ff6b35" }}>
                          {r.industry}
                        </span>
                        <h3 className="mt-2 text-lg leading-snug text-[#1b254b]">{r.title}</h3>
                        <p className="mt-1 text-sm text-gray-600">{r.companyName}</p>
                        <p className="mt-3 text-sm text-gray-600">{r.location}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* CTA band */}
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
                <div className="job-card cta-card" style={{ background: "#046bd2", color: "#fff" }}>
                  <h2 className="text-2xl text-white">Looking for Something Else?</h2>
                  <p className="mt-4 text-white/85">
                    We recruit across industries and functions &mdash; tell us what you&apos;re after and we&apos;ll search on your behalf.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                      href="/job-search"
                      className="btn btn-primary"
                      style={{ background: "#fff", color: "#046bd2", border: "none" }}
                    >
                      Browse All Jobs
                    </Link>
                    <Link
                      href="/contact-us"
                      className="btn"
                      style={{ border: "2px solid #fff", color: "#fff", background: "transparent" }}
                    >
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