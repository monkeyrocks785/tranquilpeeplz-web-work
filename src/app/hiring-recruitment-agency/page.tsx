import type { Metadata } from "next";
import ref from "@/ref/pages/hiring-recruitment-agency.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";

export const metadata: Metadata = refMetadata("/hiring-recruitment-agency");

export default function Page() {
  return <RefShell page={ref} />;
}
