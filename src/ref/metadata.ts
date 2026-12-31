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
  // Home: Next's resolver unconditionally strips a root trailing slash
  // (`pathname === '/' → origin` in resolve-url.js), but the reference
  // (AIOSEO) emits `https://tranquilpeeplz.com/`. Suppress Next's canonical
  // / og:url here; the page component emits the exact reference tags via
  // React hoisting instead.
  const isHome = route === "/";
  return {
    title: { absolute: entry.title },
    description: entry.description,
    ...(isHome ? {} : { alternates: { canonical: route } }),
    ...(entry.ogImage
      ? {
          openGraph: {
            title: entry.title,
            description: entry.description,
            ...(isHome ? {} : { url: route }),
            images: [{ url: entry.ogImage }],
          },
        }
      : {}),
  };
}
