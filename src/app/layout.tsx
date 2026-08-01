import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { StickyCta, ScrollProgress } from "@/components/site/sticky-cta";
import { company } from "@/lib/content";
import { themeInitScript } from "@/lib/themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Canonical origin used for OG tags and absolute URLs.
// Currently the GitHub Pages preview; TODO: switch to the real domain at launch.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://amanbaid99.github.io/jireh_sensing";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} — ${company.tagline}`,
    template: `%s — ${company.name}`,
  },
  description:
    "Industrial sensors, transmitters and signal conditioning for process and factory automation. Specified by engineers, calibrated, and supported on site.",
  keywords: [
    "industrial sensors",
    "proximity sensors",
    "pressure transmitters",
    "level measurement",
    "flow meters",
    "process instrumentation",
    "factory automation",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: company.name,
    title: `${company.name} — ${company.tagline}`,
    description:
      "Industrial sensors, transmitters and signal conditioning — specified by engineers, calibrated, and supported on site.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Applies the stored theme before first paint, so switching
            palettes doesn't flash the default one on every navigation. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-paper">
        <SmoothScroll />
        <ScrollProgress />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}
