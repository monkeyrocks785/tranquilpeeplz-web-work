import type { Metadata } from "next";
import ref from "@/ref/pages/for-job-seeker.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";

export const metadata: Metadata = refMetadata("/for-job-seeker");

export default function Page() {
  return <RefShell page={ref} />;
}
