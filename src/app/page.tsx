import type { Metadata } from "next";
import ref from "@/ref/pages/home.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";

export const metadata: Metadata = refMetadata("/");

export default function Page() {
  return (
    <>
      {/* LCP: home hero background photo — preload ahead of CSS parse */}
      <link
        rel="preload"
        as="image"
        href="/images/2026_06_bg-top-2.jpg"
        fetchPriority="high"
      />
      {/* Reference-parity head tags: Next strips the root trailing slash from
          metadata URLs (resolve-url.js), but AIOSEO emits them with the
          slash — React 19 hoists these into <head>. */}
      <link rel="canonical" href="https://tranquilpeeplz.com/" />
      <meta property="og:url" content="https://tranquilpeeplz.com/" />
      <RefShell page={ref} />
    </>
  );
}
