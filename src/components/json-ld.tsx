/**
 * JSON-LD structured data. Renders a plain <script type="application/ld+json">
 * — invisible, hydration-safe (static markup only).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const SITE = "https://tranquilpeeplz.com";

/** Organization + WebSite — emitted once from the root layout. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Tranquil Peeplz",
      url: SITE,
      logo: `${SITE}/images/2026_04_cropped-WhatsApp-Image-2026-04-12-at-12.28.55-PM.jpeg`,
      slogan: "Creating Possibilities Faster",
      description:
        "Trusted recruitment agency helping businesses find the right talent through efficient recruitment services.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Tranquil Peeplz",
      publisher: { "@id": `${SITE}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE}/job-search?keyword={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

/** JobPosting for a single job detail page. */
export function jobJsonLd(job: {
  title: string;
  slug: string;
  companyName: string;
  description: string;
  location: string;
  employmentType?: string | null;
  workMode?: string | null;
  salaryMin?: number | null;
  salaryMax?: number | null;
  createdAt: Date;
}) {
  const type =
    job.employmentType === "full-time"
      ? "FULL_TIME"
      : job.employmentType === "part-time"
        ? "PART_TIME"
        : job.employmentType === "contract"
          ? "CONTRACT"
          : job.employmentType === "internship"
            ? "INTERN"
            : "FULL_TIME";

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    url: `${SITE}/jobs/${job.slug}`,
    datePosted: job.createdAt.toISOString().slice(0, 10),
    employmentType: type,
    hiringOrganization: {
      "@type": "Organization",
      name: job.companyName,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: "IN",
      },
    },
    ...(job.workMode === "remote"
      ? { jobLocationType: "TELECOMMUTE" }
      : {}),
    ...(job.salaryMin || job.salaryMax
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "INR",
            value: {
              "@type": "QuantitativeValue",
              ...(job.salaryMin ? { minValue: job.salaryMin } : {}),
              ...(job.salaryMax ? { maxValue: job.salaryMax } : {}),
              unitText: "YEAR",
            },
          },
        }
      : {}),
  };
}

/** BlogPosting for a single post page. */
export function postJsonLd(post: {
  title: string;
  slug: string;
  excerpt?: string | null;
  author?: string | null;
  publishedAt?: Date | null;
  coverUrl?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || undefined,
    url: `${SITE}/blog/${post.slug}`,
    mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    ...(post.publishedAt
      ? { datePublished: post.publishedAt.toISOString() }
      : {}),
    author: {
      "@type": "Person",
      name: post.author || "Tranquil Peeplz",
    },
    publisher: { "@id": `${SITE}/#organization` },
    ...(post.coverUrl ? { image: `${SITE}${post.coverUrl}` } : {}),
  };
}

/** BreadcrumbList for inner pages. */
export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  };
}
