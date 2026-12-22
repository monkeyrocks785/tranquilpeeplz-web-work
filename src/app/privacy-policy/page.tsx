import type { Metadata } from "next";
import ref from "@/ref/pages/privacy-policy.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";

export const metadata: Metadata = refMetadata("/privacy-policy");

export default function Page() {
  return <RefShell page={ref} />;
}
