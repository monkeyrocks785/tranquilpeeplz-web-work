import type { Metadata, Viewport } from "next";
import "./globals.css";
import manifest from "@/ref/manifest.json";
import { JsonLd, siteJsonLd } from "@/components/json-ld";
import { Chatbot } from "@/components/chatbot";

const home = (manifest as Record<string, { title: string; description: string }>)["/"];

export const metadata: Metadata = {
  metadataBase: new URL("https://tranquilpeeplz.com"),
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
      <body>
        {/* Critical font — preloaded so swap-to-Chantilly doesn't reflow */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/chantilly/chantillyregular.woff2"
          crossOrigin="anonymous"
        />
        <JsonLd data={siteJsonLd} />
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
