import type { Metadata } from "next";
import ref from "@/ref/pages/for-employer.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";

export const metadata: Metadata = refMetadata("/for-employer");

export default function Page() {
  return <RefShell page={ref} />;
}
