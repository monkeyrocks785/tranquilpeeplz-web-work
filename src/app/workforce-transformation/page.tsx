import type { Metadata } from "next";
import ref from "@/ref/pages/workforce-transformation.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";

export const metadata: Metadata = refMetadata("/workforce-transformation");

export default function Page() {
  return <RefShell page={ref} />;
}
