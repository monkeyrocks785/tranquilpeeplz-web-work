import type { Metadata } from "next";
import ref from "@/ref/pages/for-employer.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = refMetadata("/for-employer");

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Employer", path: "/for-employer" },
        ])}
      />
      <RefShell page={ref} />
    </>
  );
}
