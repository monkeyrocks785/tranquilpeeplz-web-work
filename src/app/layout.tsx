import type { Metadata, Viewport } from "next";
import "./globals.css";
import manifest from "@/ref/manifest.json";

const home = (manifest as Record<string, { title: string; description: string }>)["/"];

export const metadata: Metadata = {
  metadataBase: new URL("https://tranquilpeeplz.vercel.app"),
  title: {
    default: home.title,
    template: "%s - Tranquil Peeplz",
  },
  description: home.description,
  openGraph: {
    siteName: "Tranquil Peeplz",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
