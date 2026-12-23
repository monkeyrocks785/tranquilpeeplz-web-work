/** Small shared formatting helpers. */

export function formatDate(value: Date | string | null | undefined): string {
  if (!value) return "";
  const d = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** URL-safe slug from a title. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200);
}

/** ₹ salary display — values are stored in lakhs per annum. */
export function formatSalary(min?: number | null, max?: number | null): string {
  if (!min && !max) return "";
  const fmt = (v: number) => `₹${v}L`;
  if (min && max) return `${fmt(min)} – ${fmt(max)} p.a.`;
  return `${fmt(min ?? max!)} p.a.`;
}

/** "0 - 3 Years" style experience band. */
export function formatExperience(min: number, max: number): string {
  if (!min && !max) return "Experience not specified";
  if (min === max) return `${min} Year${min === 1 ? "" : "s"}`;
  return `${min} – ${max} Years`;
}

export function timeAgo(value: Date | string | null | undefined): string {
  if (!value) return "";
  const d = typeof value === "string" ? new Date(value) : value;
  const diff = Date.now() - d.getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return formatDate(d);
}

/**
 * "December 18, 2026" — the reference's `the_date()` format, used by the
 * Astra blog cards and single-post meta. Rendered in UTC so the stored ISO
 * timestamps from the reference always land on the same calendar day.
 */
export function formatRefDate(value: Date | string | null | undefined): string {
  if (!value) return "";
  const d = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** `category-<slug>` fragment for the Astra article element's class list. */
export function categoryClass(category: string): string {
  return "category-" + category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
