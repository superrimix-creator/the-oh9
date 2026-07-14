import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE OH9",
  description: "THE OH9 official website renewal project.",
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

