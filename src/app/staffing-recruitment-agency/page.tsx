import type { Metadata } from "next";
import ref from "@/ref/pages/staffing-recruitment-agency.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";

export const metadata: Metadata = refMetadata("/staffing-recruitment-agency");

export default function Page() {
  return <RefShell page={ref} />;
}
