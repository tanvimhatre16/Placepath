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
  themeColor: "#05091F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "PlacePath — Your Placement Journey. Connected. Intelligent. Limitless.",
  description:
    "One intelligent ecosystem connecting placement opportunities, company insights, interview experiences and personalized preparation across 13 unified modules.",
  keywords: [
    "PlacePath",
    "campus placement ecosystem",
    "interview memory bank",
    "placement readiness",
    "PathAI",
    "coordinator hub",
  ],
  openGraph: {
    title: "PlacePath — Intelligent Campus Placement Ecosystem",
    description:
      "Connect students, placement coordinators, companies, and institutional analytics in one intelligent ecosystem.",
    type: "website",
    siteName: "PlacePath",
  },
  twitter: {
    card: "summary_large_image",
    title: "PlacePath — Smarter Placements. Stronger You.",
    description:
      "One intelligent ecosystem connecting placement opportunities, company insights, interview experiences and personalized preparation.",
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
