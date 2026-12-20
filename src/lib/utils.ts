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
