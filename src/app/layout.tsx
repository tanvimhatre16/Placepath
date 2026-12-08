import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#5C8CD6",
  width: "device-width",
  initialScale: 1,
};

const SITE_TITLE =
  "PlacePath — Crack Campus Placements With Verified Intelligence";
const SITE_DESCRIPTION =
  "Verified senior interview logs, company-specific readiness scores, and adaptive preparation roadmaps for campus placements.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "https://placepath.vercel.app")
  ),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "PlacePath",
    "campus placement platform",
    "interview memory bank",
    "placement readiness passport",
    "PathAI",
    "preparation roadmap",
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    siteName: "PlacePath",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#05091F] text-white selection:bg-[#258BFF]/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#0A1230] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#24D8FF] focus:ring-2 focus:ring-[#24D8FF]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
