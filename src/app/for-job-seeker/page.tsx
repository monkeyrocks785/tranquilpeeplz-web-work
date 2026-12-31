import type { Metadata } from "next";
import ref from "@/ref/pages/for-job-seeker.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = refMetadata("/for-job-seeker");

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Job Seeker", path: "/for-job-seeker" },
        ])}
      />
      <RefShell page={ref} />
    </>
  );
}
