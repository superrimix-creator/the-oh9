import { Barlow_Condensed } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://theoh9.com"),
  title: {
    default: "THE OH9 | Oh Hyeongyu Management",
    template: "%s | THE OH9",
  },
  description:
    "THE OH9 is the official management brand dedicated to professional footballer Oh Hyeongyu.",
  keywords: [
    "THE OH9",
    "Oh Hyeongyu",
    "오현규",
    "football management",
    "footballer",
    "Beşiktaş JK",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: "THE OH9",
    title: "THE OH9 | Oh Hyeongyu Management",
    description:
      "Independent management for professional footballer Oh Hyeongyu.",
    images: [
      {
        url: "/og.png",
        width: 1733,
        height: 909,
        alt: "THE OH9 — Oh Hyeongyu Management",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "THE OH9 | Oh Hyeongyu Management",
    description:
      "Independent management for professional footballer Oh Hyeongyu.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f0f10",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "THE OH9",
  url: "https://theoh9.com",
  email: "contact@theoh9.com",
  description:
    "Independent management brand dedicated to professional footballer Oh Hyeongyu.",
};

const display = Barlow_Condensed({weight: "700", subsets:["latin","latin-ext"], variable:"--oh-display", display:"swap"});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={display.variable} lang="ko" suppressHydrationWarning>
      <body>
        <LoadingScreen />
        <a className="skip-link" href="#main-content">
          본문으로 바로가기
        </a>
        {children}
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          type="application/ld+json"
        />
      </body>
    </html>
  );
}
