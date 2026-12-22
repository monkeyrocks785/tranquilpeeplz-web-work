import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RefChrome } from "@/ref/ref-shell";
import { CtaBand } from "@/components/ui";
import { getJobBySlug, getAllJobSlugs, getOpenJobs } from "@/lib/jobs";
import type { Job } from "@/lib/db/schema";
import { formatSalary, formatExperience, formatDate } from "@/lib/utils";
import { ApplyForm } from "@/components/apply-form";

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
    openGraph: {
      type: "article",
      title: `${job.title} — ${job.companyName}`,
      description: job.summary,
    },
  };
}

export default function JobDetailPage({ params }: Props) {
  return (
    <RefChrome>
      <Suspense
        fallback={
          <div className="container-site py-24 text-center text-sm text-muted">
            Loading role…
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
  const facts: Array<[string, string]> = [
    ["Industry", job.industry],
    ["Location", job.location],
    ["Work mode", job.workMode],
    ["Employment type", job.employmentType],
    ["Experience", formatExperience(job.experienceMin, job.experienceMax)],
    ...(job.salaryMin || job.salaryMax
      ? ([["Salary", formatSalary(job.salaryMin, job.salaryMax)]] as Array<
          [string, string]
        >)
      : []),
    ["Openings", String(job.openings)],
    ["Posted", formatDate(job.createdAt)],
  ];

  return (
    <>
      {/* Header */}
      <section className="border-b border-border bg-surface-soft">
        <div className="container-site py-12 sm:py-16">
          <Link
            href="/job-search"
            className="text-sm font-medium text-primary hover:underline"
          >
            ← Back to job search
          </Link>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-wide text-primary">
                  {job.industry}
                </span>
                {job.featured ? (
                  <span className="rounded bg-primary px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                    Featured
                  </span>
                ) : null}
              </div>
              <h1 className="mt-2 text-3xl tracking-tight sm:text-4xl">
                {job.title}
              </h1>
              <p className="mt-2 text-lg text-body">{job.companyName}</p>
              <p className="mt-3 text-sm text-muted">
                {job.location} · {job.workMode} · {job.employmentType} · Posted{" "}
                <time dateTime={job.createdAt.toISOString()}>
                  {formatDate(job.createdAt)}
                </time>
              </p>
            </div>

            <a href="#apply" className="btn btn-primary">
              Apply Now
            </a>
          </div>
        </div>
      </section>

      {/* Body + apply */}
      <section className="section-pad">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_400px]">
          <div>
            <p className="lead">{job.summary}</p>

            {job.description ? (
              <>
                <h2 className="mt-10 text-xl">About the Role</h2>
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
                <h2 className="mt-10 text-xl">Responsibilities</h2>
                <ul className="list-check mt-4">
                  {job.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </>
            ) : null}

            {job.requirements.length > 0 ? (
              <>
                <h2 className="mt-10 text-xl">Requirements</h2>
                <ul className="list-check mt-4">
                  {job.requirements.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </>
            ) : null}

            {job.skills.length > 0 ? (
              <>
                <h2 className="mt-10 text-xl">Skills</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-surface-soft px-4 py-1.5 text-sm text-body"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </>
            ) : null}

            {/* Quick facts */}
            <div className="mt-12 rounded-lg border border-border bg-surface-soft p-6">
              <h2 className="text-lg">Job Snapshot</h2>
              <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                {facts.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex justify-between gap-4 border-b border-border pb-2"
                  >
                    <dt className="text-muted">{k}</dt>
                    <dd className="font-medium capitalize text-heading">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Apply card */}
          <div id="apply" className="lg:sticky lg:top-[90px] lg:self-start">
            <div className="card p-7">
              <h2 className="text-xl">Apply for this role</h2>
              <p className="mt-2 text-sm text-muted">
                Our team reviews every application. If there&apos;s a fit,
                we&apos;ll brief you before any client interview.
              </p>
              <div className="mt-6">
                <ApplyForm jobId={job.id} jobTitle={job.title} />
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-border bg-surface-soft p-5 text-sm text-muted">
              Want to see similar roles?{" "}
              <Link href="/job-search" className="font-medium text-primary">
                Browse the job board
              </Link>
              .
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 ? (
        <section className="section-pad bg-surface-soft">
          <div className="container-site">
            <h2 className="text-2xl">Similar Roles</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/jobs/${r.slug}`}
                  className="card card-hover block p-6"
                >
                  <span className="text-xs font-medium uppercase tracking-wide text-primary">
                    {r.industry}
                  </span>
                  <h3 className="mt-2 text-lg leading-snug">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted">{r.companyName}</p>
                  <p className="mt-3 text-sm text-muted">{r.location}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        title="Looking for Something Else?"
        description="We recruit across industries and functions — tell us what you're after and we'll search on your behalf."
        primary={{ href: "/job-search", label: "Browse All Jobs" }}
        secondary={{ href: "/contact-us", label: "Contact Us" }}
      />
    </>
  );
}
