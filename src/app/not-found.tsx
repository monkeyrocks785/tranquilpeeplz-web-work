import type { Metadata } from "next";
import ref from "@/ref/pages/__404.json";
import { RefShell } from "@/ref/ref-shell";

export const metadata: Metadata = {
  title: "Page not found – Tranquil Peeplz",
};

/** The reference site's own 404 page (captured as post-a-job.html). */
export default function NotFound() {
  return <RefShell page={ref} />;
}
