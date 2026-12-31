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
  q?: string;
  industry?: string;
  type?: string;
  page?: string;
}

interface Props {
  searchParams: Promise<Search>;
}

function mapJobType(v?: string): { employmentType?: string; workMode?: string } {
  if (!v) return {};
  const t = v.toLowerCase();
  if (t === "remote") return { workMode: "remote" };
  if (t === "full-time" || t === "part-time" || t === "internship" || t === "contract") {
    return { employmentType: t };
  }
  return {};
}

function toSelectValue(v?: string): string {
  if (!v) return "";
  const t = v.toLowerCase();
  if (t === "full-time" || t === "part-time" || t === "remote" || t === "internship" || t === "contract") {
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  return "";
}

const INDUSTRIES = [
  "Technology",
  "Healthcare",
  "Finance",
  "Manufacturing",
  "Retail",
  "Education",
  "Hospitality",
  "Construction",
  "Real Estate",
  "Transportation",
  "Media",
  "Non-Profit",
] as const;

const LOCATIONS = [
  "Bangalore",
  "Mumbai",
  "Delhi",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
  "Gurgaon",
  "Noida",
  "Remote",
] as const;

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
                <div className="job-card text-center text-sm text-gray-500 py-12">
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

  /** Build URL removing specific filter params. */
  const urlWithout = (...paramsToRemove: string[]) => {
    const p = new URLSearchParams();
    if (keyword && !paramsToRemove.includes("keyword")) p.set("keyword", keyword);
    if (location && !paramsToRemove.includes("location")) p.set("location", location);
    if (category && !paramsToRemove.includes("category")) p.set("category", category);
    if (jobType && !paramsToRemove.includes("job_type")) p.set("job_type", jobType);
    // never include page in filter removals
    const qs = p.toString();
    return qs ? `/job-search?${qs}` : "/job-search";
  };

  const { items, totalPages, total } = await searchOpenJobs(page, PER_PAGE, {
    q: keyword,
    location,
    industry: category,
    ...typeFilter,
  });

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

  const hasActiveFilters = keyword || location || category || jobType;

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
            className="elementor-element elementor-element-9871b12 e-con e-atomic-element e-flexbox-base"
          >
            <div
              data-id="1da08a0"
              data-element_type="widget"
              data-e-type="widget"
              data-widget_type="shortcode.default"
              className="elementor-element elementor-element-1da08a0 elementor-widget elementor-widget-shortcode"
            >
              <div className="elementor-shortcode">
                {/* Hero Section */}
                <div className="job-hero-modern">
                  <div className="job-hero-content">
                    <h1>Find Your <span>Perfect Job</span></h1>
                    <p className="job-hero-subtitle">
                      Explore {total} open roles across top companies. Filter by role, location, industry, and more.
                    </p>
                  </div>
                </div>

                {/* Search & Filter Form */}
                <form method="GET" action="/job-search" className="job-search-form-modern" noValidate>
                  <div className="search-form-row">
                    <div className="search-field-group">
                      <label htmlFor="keyword" className="field-label">
                        Keyword
                      </label>
                      <div className="input-with-icon">
                        <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="11" cy="11" r="8" />
                          <path d="M21 21l-4.35-4.35" />
                        </svg>
                        <input
                          type="text"
                          id="keyword"
                          name="keyword"
                          placeholder="Job title, keyword, or company"
                          defaultValue={keyword ?? ""}
                          className="search-input"
                        />
                      </div>
                    </div>

                    <div className="search-field-group">
                      <label htmlFor="location" className="field-label">
                        Location
                      </label>
                      <div className="input-with-icon">
                        <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <input
                          type="text"
                          id="location"
                          name="location"
                          placeholder="City, state, or 'Remote'"
                          defaultValue={location ?? ""}
                          className="search-input"
                          list="location-suggestions"
                        />
                        <datalist id="location-suggestions">
                          {LOCATIONS.map((loc) => (
                            <option key={loc} value={loc} />
                          ))}
                        </datalist>
                      </div>
                    </div>

                    <div className="search-field-group">
                      <label htmlFor="category" className="field-label">
                        Industry
                      </label>
                      <div className="input-with-icon">
                        <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                          <path d="M8 21h8M12 17v4" />
                        </svg>
                        <input
                          type="text"
                          id="category"
                          name="category"
                          placeholder="All Industries"
                          defaultValue={category ?? ""}
                          className="search-input"
                          list="industry-suggestions"
                        />
                        <datalist id="industry-suggestions">
                          {INDUSTRIES.map((ind) => (
                            <option key={ind} value={ind} />
                          ))}
                        </datalist>
                      </div>
                    </div>

                    <div className="search-field-group">
                      <label htmlFor="job_type" className="field-label">
                        Type
                      </label>
                      <div className="select-wrapper">
                        <select
                          id="job_type"
                          name="job_type"
                          defaultValue={jobType ?? ""}
                          className="search-select"
                        >
                          <option value="">All Types</option>
                          <option value="Full-time">Full-time</option>
                          <option value="Part-time">Part-time</option>
                          <option value="Remote">Remote</option>
                          <option value="Internship">Internship</option>
                          <option value="Contract">Contract</option>
                        </select>
                        <svg className="select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="search-form-actions">
                    <button type="submit" className="search-btn-modern">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.35-4.35" />
                      </svg>
                      Search Jobs
                    </button>
                    {hasActiveFilters && (
                      <a href="/job-search" className="reset-btn-modern">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                          <path d="M3 3h18v18H3z" />
                          <path d="M17 3a2.85 2.83 0 1 1 4 4" />
                        </svg>
                        Clear Filters
                      </a>
                    )}
                  </div>

                  {/* Active filter chips */}
                  {hasActiveFilters && (
                    <div className="active-filters" role="list" aria-label="Active filters">
                      {keyword && (
                        <span className="filter-chip" role="listitem">
                          Keyword: &quot;{keyword}&quot;
                          <button
                            type="button"
                            onClick={() => {
                              const url = new URL(window.location.href);
                              url.searchParams.delete("keyword");
                              url.searchParams.delete("q");
                              window.location.href = url.toString();
                            }}
                            className="filter-chip-remove"
                            aria-label="Remove keyword filter"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      {location && (
                        <span className="filter-chip" role="listitem">
                          Location: {location}
                          <button
                            type="button"
                            onClick={() => {
                              const url = new URL(window.location.href);
                              url.searchParams.delete("location");
                              window.location.href = url.toString();
                            }}
                            className="filter-chip-remove"
                            aria-label="Remove location filter"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      {category && (
                        <span className="filter-chip" role="listitem">
                          Industry: {category}
                          <button
                            type="button"
                            onClick={() => {
                              const url = new URL(window.location.href);
                              url.searchParams.delete("category");
                              url.searchParams.delete("industry");
                              window.location.href = url.toString();
                            }}
                            className="filter-chip-remove"
                            aria-label="Remove industry filter"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      {jobType && (
                        <span className="filter-chip" role="listitem">
                          Type: {jobType}
                          <button
                            type="button"
                            onClick={() => {
                              const url = new URL(window.location.href);
                              url.searchParams.delete("job_type");
                              url.searchParams.delete("type");
                              window.location.href = url.toString();
                            }}
                            className="filter-chip-remove"
                            aria-label="Remove type filter"
                          >
                            ×
                          </button>
                        </span>
                      )}
                    </div>
                  )}
                </form>

                {/* Active filter chips */}
                {hasActiveFilters && (
                  <div className="active-filters" role="list" aria-label="Active filters">
                    {keyword && (
                      <span className="filter-chip" role="listitem">
                        Keyword: &quot;{keyword}&quot;
                        <a href={urlWithout("keyword")} className="filter-chip-remove" aria-label="Remove keyword filter">
                          ×
                        </a>
                      </span>
                    )}
                    {location && (
                      <span className="filter-chip" role="listitem">
                        Location: {location}
                        <a href={urlWithout("location")} className="filter-chip-remove" aria-label="Remove location filter">
                          ×
                        </a>
                      </span>
                    )}
                    {category && (
                      <span className="filter-chip" role="listitem">
                        Industry: {category}
                        <a href={urlWithout("category")} className="filter-chip-remove" aria-label="Remove industry filter">
                          ×
                        </a>
                      </span>
                    )}
                    {jobType && (
                      <span className="filter-chip" role="listitem">
                        Type: {jobType}
                        <a href={urlWithout("job_type")} className="filter-chip-remove" aria-label="Remove type filter">
                          ×
                        </a>
                      </span>
                    )}
                  </div>
                )}

                {/* Results Section */}
                <div className="job-results-section">
                  <div className="results-header">
                    <div className="results-count">
                      <strong>{total}</strong> {total === 1 ? "role" : "roles"} found
                    </div>
                    {hasActiveFilters && (
                      <a href="/job-search" className="clear-all-link">
                        Clear all filters
                      </a>
                    )}
                  </div>

                  <div className="job-list-modern">
                    {items.length === 0 ? (
                      <div className="job-card-modern no-results">
                        <div className="no-results-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="11" cy="11" r="8" />
                            <path d="M21 21l-4.35-4.35" />
                            <path d="M8 8l6 6" />
                            <path d="M16 8l-6 6" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-[#1b254b] mb-2">
                          No matching roles right now
                        </h3>
                        <p className="text-sm leading-relaxed text-gray-600 mb-6 max-w-md mx-auto">
                          Try adjusting your filters or search terms. We&apos;re always adding new roles.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                          <Link href="/job-search" className="view-job-modern">
                            View All Jobs
                          </Link>
                          <Link href="/contact-us" className="apply-job-modern">
                            Share Your Resume
                          </Link>
                        </div>
                      </div>
                    ) : (
                      items.map((job) => <JobCard key={job.id} job={job} />)
                    )}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="ast-pagination-modern">
                      <nav className="navigation pagination" aria-label="Job pagination">
                        <div className="nav-links">
                          {page > 1 && (
                            <a className="prev page-numbers" href={hrefFor(page - 1)}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pagination-icon">
                                <path d="M15 18l-6-6 6-6" />
                              </svg>
                              Previous
                            </a>
                          )}

                          <div className="page-numbers-list">
                            {getPageNumbers(page, totalPages).map((n) =>
                              n === "ellipsis" ? (
                                <span key="ellipsis" className="page-numbers ellipsis" aria-hidden="true">
                                  …
                                </span>
                              ) : n === page ? (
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
                          </div>

                          {page < totalPages && (
                            <a className="next page-numbers" href={hrefFor(page + 1)}>
                              Next
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pagination-icon">
                                <path d="M9 18l6-6-6-6" />
                              </svg>
                            </a>
                          )}
                        </div>
                      </nav>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getPageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "ellipsis")[] = [];
  const delta = 2;
  let left = Math.max(2, current - delta);
  let right = Math.min(total - 1, current + delta);

  if (current <= delta + 1) right = 5;
  if (current >= total - delta) left = total - 4;

  pages.push(1);
  if (left > 2) pages.push("ellipsis");
  for (let i = left; i <= right; i++) pages.push(i);
  if (right < total - 1) pages.push("ellipsis");
  if (total > 1) pages.push(total);
  return pages;
}

function JobCard({ job }: { job: JobSummary }) {
  return (
    <Link href={`/jobs/${job.slug}`} className="job-card-modern no-underline" aria-label={`View ${job.title} at ${job.companyName}`}>
      <div className="job-card-header">
        <div className="job-card-company">
          <span className="job-company-name">{job.companyName}</span>
          {job.featured && (
            <span className="badge featured">Featured</span>
          )}
        </div>
        <span className="job-industry-badge">{job.industry}</span>
      </div>

      <h3 className="job-card-title">{job.title}</h3>

      <div className="job-card-meta">
        <span className="meta-item" title="Location">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="meta-icon">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {job.location}
        </span>
        <span className="meta-item" title="Work mode">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="meta-icon">
            <path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10" />
            <path d="M16 19h6" />
            <path d="M19 22v-6" />
            <circle cx="9" cy="19" r="2" />
            <path d="M20 9V7a2 2 0 0 0-2-2h-5" />
          </svg>
          {job.workMode}
        </span>
        <span className="meta-item" title="Employment type">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="meta-icon">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
          {job.employmentType}
        </span>
        {job.experienceMin || job.experienceMax ? (
          <span className="meta-item" title="Experience">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="meta-icon">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            {formatExperience(job.experienceMin, job.experienceMax)}
          </span>
        ) : null}
        {(job.salaryMin || job.salaryMax) && (
          <span className="meta-item salary" title="Salary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="meta-icon">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            {formatSalary(job.salaryMin, job.salaryMax)}
          </span>
        )}
        <time className="meta-item posted" dateTime={job.createdAt.toISOString()} title="Posted date">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="meta-icon">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          {formatDate(job.createdAt)}
        </time>
      </div>

      <p className="job-card-summary">{job.summary}</p>

      <div className="job-card-footer">
        <span className="view-job-text">View Details</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="arrow-icon">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}