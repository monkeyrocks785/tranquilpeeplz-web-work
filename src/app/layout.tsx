import type { Metadata } from "next";
import { Roboto, Roboto_Slab } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* Chantilly — brand display face, self-hosted from assets/fonts */
const chantilly = localFont({
  src: [
    {
      path: "../../assets/fonts/chantilly/chantillyregular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../assets/fonts/chantilly/chantillybold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../assets/fonts/chantilly/chantillyitalic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-chantilly",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tranquilpeeplz.vercel.app"),
  title: {
    default: "Tranquil Peeplz — Creating Possibilities Faster",
    template: "%s | Tranquil Peeplz",
  },
  description:
    "Tranquil Peeplz is a Bangalore-based recruitment and staffing agency helping companies hire with pace and precision — and helping people find work worth doing.",
  openGraph: {
    siteName: "Tranquil Peeplz",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${robotoSlab.variable} ${chantilly.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
