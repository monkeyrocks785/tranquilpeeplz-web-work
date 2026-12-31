import type { Metadata } from "next";
import ref from "@/ref/pages/blog.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { BlogArchive } from "@/components/blog/archive";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = refMetadata("/blog");

/**
 * Blog archive page 1 — reference markup (Astra `ast-blog-layout-4-grid`).
 * The capture has no page title above the grid; the archive starts directly
 * under the masthead, so no hero is rendered here either.
 */
export default function BlogPage() {
  return (
    <RefShell page={ref}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <BlogArchive page={1} />
    </RefShell>
  );
}
