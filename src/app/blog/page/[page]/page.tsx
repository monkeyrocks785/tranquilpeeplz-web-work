import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ref from "@/ref/pages/blog.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { BlogArchive } from "@/components/blog/archive";
import { getPostsArchive } from "@/lib/blog";

/* Archive pages depend on the DB — render per request. */
export const instant = false;

interface Props {
  params: Promise<{ page: string }>;
}

const base = refMetadata("/blog");
const BASE_TITLE =
  typeof base.title === "object" && base.title && "absolute" in base.title
    ? base.title.absolute
    : "Recruitment, Staffing & Career Blog | Tranquil Peeplz";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 2) return {};

  const suffix = ` - Page ${n}`;
  return {
    title: { absolute: `${BASE_TITLE}${suffix}` },
    description: `${base.description ?? ""}${suffix}`,
    /* Matches the reference: paginated archives ship noindex,nofollow. */
    robots: { index: false, follow: false },
  };
}

export default async function BlogArchivePage({ params }: Props) {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 2) notFound();

  const { totalPages } = await getPostsArchive(n);
  if (n > totalPages) notFound();

  return (
    <RefShell page={ref}>
      <BlogArchive page={n} />
    </RefShell>
  );
}
