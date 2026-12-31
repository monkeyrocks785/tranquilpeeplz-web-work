import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ref from "@/ref/pages/job-search.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { searchOpenJobs, type JobSummary } from "@/lib/jobs";
import { formatSalary, formatExperience, formatDate } from "@/lib/utils";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = refMetadata("/job-search");

interface Search {
  keyword?: string;
  location?: string;
  category?: string;
  job_type?: string;
  /* legacy filter names (pre-restyle links keep working) */
  q?: string;
  industry?: string;
  type?: string;
  page?: string;
}

interface Props {
  searchParams: Promise<Search>;
}

/** job_type select value → DB filter (ref's taxonomy vs our schema). */
function mapJobType(v?: string): { employmentType?: string; workMode?: string } {
  if (!v) return {};
  const t = v.toLowerCase();
  if (t === "remote") return { workMode: "remote" };
  if (t === "full-time" || t === "part-time" || t === "internship" || t === "contract") {
    return { employmentType: t };
  }
  return {};
}

/** Legacy lowercase filter value → ref select option value. */
function toSelectValue(v?: string): string {
  if (!v) return "";
  const t = v.toLowerCase();
  if (t === "full-time" || t === "part-time" || t === "remote" || t === "internship" || t === "contract") {
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  return "";
}

export default function JobSearchPage({ searchParams }: Props) {
  return (
    <RefShell page={ref}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Job Search", path: "/job-search" },
        ])}
      />
      <Suspense
        fallback={
          <div id="content" className="site-content">
            <div className="ast-container">
              <div className="job-list">
                <div className="job-card text-center text-sm text-gray-500">
                  Loading roles…
                </div>
              </div>
            </div>
          </div>
        }
      >
        <Results searchParams={searchParams} />
      </Suspense>
    </RefShell>
  );
}

async function Results({ searchParams }: Props) {
  const sp = await searchParams;

  const keyword = sp.keyword?.trim() || sp.q?.trim() || undefined;
  const location = sp.location?.trim() || undefined;
  const category = sp.category?.trim() || sp.industry?.trim() || undefined;
  const jobType =
    sp.job_type?.trim() ||
    (sp.type ? toSelectValue(sp.type) : undefined) ||
    undefined;

  const typeFilter = mapJobType(jobType);

  const PER_PAGE = 12;
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);

  const { items, totalPages } = await searchOpenJobs(page, PER_PAGE, {
    q: keyword,
    location,
    industry: category,
    ...typeFilter,
  });

  /** Preserve active filters across page links. */
  const hrefFor = (n: number) => {
    const p = new URLSearchParams();
    if (keyword) p.set("keyword", keyword);
    if (location) p.set("location", location);
    if (category) p.set("category", category);
    if (jobType) p.set("job_type", jobType);
    if (n > 1) p.set("page", String(n));
    const qs = p.toString();
    return qs ? `/job-search?${qs}` : "/job-search";
  };

  return (
    <div id="content" className="site-content">
      <div className="ast-container">
        <div
          data-elementor-type="wp-page"
          data-elementor-id="2248"
          className="elementor elementor-2248"
        >
          <div
            data-id="9871b12"
            data-element_type="e-flexbox"
            data-e-type="e-flexbox"
            data-interaction-id="9871b12"
            className="elementor-element elementor-element-9871b12 e-con e-atomic-element e-flexbox-base e-7aa2f53"
          >
            <div
              data-id="1da08a0"
              data-element_type="widget"
              data-e-type="widget"
              data-widget_type="shortcode.default"
              className="elementor-element elementor-element-1da08a0 elementor-widget elementor-widget-shortcode"
            >
              <div className="elementor-shortcode">
                <div className="job-hero">
                  <h1>
                    Find Your <span>Perfect Job</span>
                  </h1>
                </div>

                <form method="GET" action="/job-search" className="job-search-form">
                  <div className="job-fields">
                    <input
                      type="text"
                      name="keyword"
                      placeholder="Job title or keyword"
                      defaultValue={keyword ?? ""}
                    />
                    <input
                      type="text"
                      name="location"
                      placeholder="City or state"
                      defaultValue={location ?? ""}
                    />
                    <input
                      type="text"
                      name="category"
                      placeholder="All Categories"
                      defaultValue={category ?? ""}
                    />
                    <select name="job_type" defaultValue={jobType ?? ""}>
                      <option value="">Full-time</option>
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Remote</option>
                      <option>Internship</option>
                      <option>Contract</option>
                    </select>
                  </div>

                  <div className="job-buttons">
                    <button className="search-btn" type="submit">
                      Search Jobs
                    </button>
                    <a href="/job-search" className="reset-btn">
                      Reset
                    </a>
                  </div>
                </form>

                <div className="job-list">
                  {items.length === 0 ? (
                    <div className="job-card">
                      <h3 className="text-lg font-semibold text-[#1b254b]">
                        No matching roles right now
                      </h3>
                      <p className="mb-4 text-sm leading-relaxed text-gray-600">
                        Try clearing the filters — or share your resume and
                        we&apos;ll reach out when something that fits comes up.
                      </p>
                      <Link href="/job-search" className="view-job">
                        Reset Search
                      </Link>
                      <Link
                        href="/contact-us"
                        className="apply-job inline-block no-underline"
                      >
                        Share your resume
                      </Link>
                    </div>
                  ) : (
                    items.map((job) => <JobCard key={job.id} job={job} />)
                  )}
                </div>

                {totalPages > 1 ? (
                  <div className="ast-pagination">
                    <nav
                      className="navigation pagination"
                      aria-label="Job pagination"
                    >
                      <div className="nav-links">
                        {page > 1 ? (
                          <a className="prev page-numbers" href={hrefFor(page - 1)}>
                            <span className="ast-left-arrow" aria-hidden="true">
                              &larr;
                            </span>{" "}
                            Previous
                          </a>
                        ) : null}

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                          (n) =>
                            n === page ? (
                              <span
                                key={n}
                                aria-current="page"
                                className="page-numbers current"
                              >
                                {n}
                              </span>
                            ) : (
                              <a key={n} className="page-numbers" href={hrefFor(n)}>
                                {n}
                              </a>
                            ),
                        )}

                        {page < totalPages ? (
                          <a className="next page-numbers" href={hrefFor(page + 1)}>
                            Next{" "}
                            <span className="ast-right-arrow" aria-hidden="true">
                              &rarr;
                            </span>
                          </a>
                        ) : null}
                      </div>
                    </nav>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function JobCard({ job }: { job: JobSummary }) {
  return (
    <div className="job-card">
      <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-[#1b254b]">
        <Link href={`/jobs/${job.slug}`} className="no-underline">
          {job.title}
        </Link>
        {job.featured ? (
          <span className="rounded bg-[#ff6b35] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
            Featured
          </span>
        ) : null}
      </h3>

      <p className="-mt-2 mb-3 text-sm font-medium text-gray-600">
        {job.companyName} <span className="text-gray-400">·</span>{" "}
        {job.industry}
      </p>

      <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-600">
        {job.summary}
      </p>

      <div className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-500">
        <span>{job.location}</span>
        <span className="capitalize">{job.workMode}</span>
        <span className="capitalize">{job.employmentType}</span>
        <span>{formatExperience(job.experienceMin, job.experienceMax)}</span>
        {job.salaryMin || job.salaryMax ? (
          <span className="font-semibold text-[#1b254b]">
            {formatSalary(job.salaryMin, job.salaryMax)}
          </span>
        ) : null}
        <time dateTime={job.createdAt.toISOString()}>
          {formatDate(job.createdAt)}
        </time>
      </div>

      <Link href={`/jobs/${job.slug}`} className="view-job">
        View Job
      </Link>
    </div>
  );
}
