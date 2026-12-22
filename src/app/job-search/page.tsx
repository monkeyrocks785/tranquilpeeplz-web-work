import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ref from "@/ref/pages/job-search.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { PageHero, CtaBand } from "@/components/ui";
import { getOpenJobs, getIndustries, type JobSummary } from "@/lib/jobs";
import { formatSalary, formatExperience, formatDate } from "@/lib/utils";

export const metadata: Metadata = refMetadata("/job-search");

interface Search {
  q?: string;
  industry?: string;
  type?: string;
  location?: string;
}

interface Props {
  searchParams: Promise<Search>;
}

export default function JobSearchPage({ searchParams }: Props) {
  return (
    <RefShell page={ref}>
      <PageHero
        title="Job Search"
        description="Every role here is reviewed and approved by our team before it goes up. Find the one that fits."
      />

      <Suspense
        fallback={
          <div className="container-site py-16 text-center text-sm text-muted">
            Loading roles…
          </div>
        }
      >
        <Results searchParams={searchParams} />
      </Suspense>

      <CtaBand
        title="Not Seeing It? We Probably Know Where It Is"
        description="Tell us the role you're after and we'll search our live requirements — and our network — on your behalf."
        primary={{ href: "/contact-us", label: "Contact Us" }}
        secondary={{ href: "/for-job-seeker", label: "For Job Seekers" }}
      />
    </RefShell>
  );
}

async function Results({ searchParams }: Props) {
  const sp = await searchParams;
  const filters = {
    q: sp.q?.trim() || undefined,
    industry: sp.industry?.trim() || undefined,
    employmentType: sp.type?.trim() || undefined,
    location: sp.location?.trim() || undefined,
  };

  const [jobs, industries] = await Promise.all([
    getOpenJobs(60, filters),
    getIndustries(),
  ]);

  const hasFilters = Boolean(
    filters.q || filters.industry || filters.employmentType || filters.location,
  );

  return (
    <section className="section-pad pt-10">
      <div className="container-site grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Filter rail */}
        <aside className="lg:sticky lg:top-[90px] lg:self-start">
          <form className="space-y-5 border border-border bg-surface p-5">
            <p className="text-sm font-semibold text-heading">Filter jobs</p>

            <div>
              <label htmlFor="q" className="field-label">
                Keyword
              </label>
              <input
                id="q"
                name="q"
                defaultValue={filters.q ?? ""}
                className="field"
                placeholder="Title, skill or company"
              />
            </div>

            <div>
              <label htmlFor="industry" className="field-label">
                Industry
              </label>
              <select
                id="industry"
                name="industry"
                defaultValue={filters.industry ?? ""}
                className="field"
              >
                <option value="">All industries</option>
                {industries.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="type" className="field-label">
                Employment type
              </label>
              <select
                id="type"
                name="type"
                defaultValue={filters.employmentType ?? ""}
                className="field"
              >
                <option value="">Any type</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </div>

            <div>
              <label htmlFor="location" className="field-label">
                Location
              </label>
              <input
                id="location"
                name="location"
                defaultValue={filters.location ?? ""}
                className="field"
                placeholder="e.g. Bangalore"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="btn btn-primary flex-1 !py-2.5"
              >
                Apply
              </button>
              {hasFilters ? (
                <Link href="/job-search" className="btn btn-outline !py-2.5">
                  Clear
                </Link>
              ) : null}
            </div>
          </form>
        </aside>

        {/* Results */}
        <div>
          <p className="mb-5 text-sm text-muted">
            <strong className="text-heading">{jobs.length}</strong>{" "}
            {jobs.length === 1 ? "role" : "roles"} found
            {filters.q ? (
              <>
                {" "}
                for{" "}
                <strong className="text-heading">
                  &ldquo;{filters.q}&rdquo;
                </strong>
              </>
            ) : null}
          </p>

          {jobs.length === 0 ? (
            <div className="card p-12 text-center">
              <h2 className="text-2xl">No matching roles right now</h2>
              <p className="lead mt-3">
                Try clearing filters — or send us your resume and we&apos;ll
                reach out when something fits.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/job-search" className="btn btn-outline">
                  Clear filters
                </Link>
                <Link href="/contact-us" className="btn btn-primary">
                  Share your resume
                </Link>
              </div>
            </div>
          ) : (
            <ul className="space-y-4">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </ul>
          )}

          <p className="mt-8 text-center text-sm text-muted">
            Don&apos;t see the right role?{" "}
            <Link href="/post-a-job" className="font-medium text-primary">
              Post your requirement
            </Link>{" "}
            or{" "}
            <Link href="/contact-us" className="font-medium text-primary">
              contact our team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

function JobCard({ job }: { job: JobSummary }) {
  return (
    <li>
      <Link href={`/jobs/${job.slug}`} className="card card-hover block p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wide text-primary">
                {job.industry}
              </span>
              {job.featured ? (
                <span className="rounded bg-primary-soft px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                  Featured
                </span>
              ) : null}
            </div>
            <h2 className="mt-1.5 text-xl leading-snug">{job.title}</h2>
            <p className="mt-1 text-sm font-medium text-body">
              {job.companyName}
            </p>
          </div>
          <span className="text-xs text-muted">
            <time dateTime={job.createdAt.toISOString()}>
              {formatDate(job.createdAt)}
            </time>
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
          {job.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted">
          <span>{job.location}</span>
          <span className="capitalize">{job.workMode}</span>
          <span className="capitalize">{job.employmentType}</span>
          <span>{formatExperience(job.experienceMin, job.experienceMax)}</span>
          {job.salaryMin || job.salaryMax ? (
            <span className="font-medium text-heading">
              {formatSalary(job.salaryMin, job.salaryMax)}
            </span>
          ) : null}
        </div>
      </Link>
    </li>
  );
}
