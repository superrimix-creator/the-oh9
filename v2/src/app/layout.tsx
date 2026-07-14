import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE OH9 | Oh Hyeongyu Management",
  description:
    "THE OH9 is the official management brand dedicated to professional footballer Oh Hyeongyu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
