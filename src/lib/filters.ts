/**
 * Job-search filter option lists, shared by the job-search page (dropdowns)
 * and the chatbot (actionable quick replies that deep-link into /job-search).
 * Kept in lib so the client chatbot never imports the server page module.
 */
export const LOCATIONS = [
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

export const INDUSTRIES = [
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

export const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Remote",
  "Internship",
  "Contract",
] as const;

/** Build a /job-search href for the given filters (empty → bare /job-search). */
export function jobSearchHref(filters: {
  keyword?: string;
  location?: string;
  category?: string;
  jobType?: string;
}): string {
  const p = new URLSearchParams();
  if (filters.keyword) p.set("keyword", filters.keyword);
  if (filters.location) p.set("location", filters.location);
  if (filters.category) p.set("category", filters.category);
  if (filters.jobType) p.set("job_type", filters.jobType);
  const qs = p.toString();
  return qs ? `/job-search?${qs}` : "/job-search";
}
