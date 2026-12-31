import type { Metadata } from "next";
import ref from "@/ref/pages/staffing-recruitment-agency.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = refMetadata("/staffing-recruitment-agency");

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Staffing Recruitment Agency", path: "/staffing-recruitment-agency" },
        ])}
      />
      <RefShell page={ref} />
    </>
  );
}
