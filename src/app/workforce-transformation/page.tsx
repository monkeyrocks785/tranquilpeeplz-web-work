import type { Metadata } from "next";
import ref from "@/ref/pages/workforce-transformation.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = refMetadata("/workforce-transformation");

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Workforce Transformation", path: "/workforce-transformation" },
        ])}
      />
      <RefShell page={ref} />
    </>
  );
}
