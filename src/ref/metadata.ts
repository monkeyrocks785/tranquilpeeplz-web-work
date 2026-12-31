import type { Metadata } from "next";
import manifest from "./manifest.json";

type Entry = {
  title: string;
  description: string;
  ogImage?: string;
  kind: string;
};

/** Next.js metadata for a reference route, taken from the captured <title>/meta. */
export function refMetadata(route: string): Metadata {
  const entry = (manifest as Record<string, Entry>)[route];
  if (!entry) return {};
  return {
    title: { absolute: entry.title },
    description: entry.description,
    alternates: { canonical: route },
    ...(entry.ogImage
      ? {
          openGraph: {
            title: entry.title,
            description: entry.description,
            url: route,
            images: [{ url: entry.ogImage }],
          },
        }
      : {}),
  };
}
