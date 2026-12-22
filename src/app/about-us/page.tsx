import type { Metadata } from "next";
import ref from "@/ref/pages/about-us.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";

export const metadata: Metadata = refMetadata("/about-us");

export default function Page() {
  return <RefShell page={ref} />;
}
