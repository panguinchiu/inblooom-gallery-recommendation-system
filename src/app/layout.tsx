import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "樂見｜內在探索空間 (LE JIAN｜Inner Work)",
  description:
    "Carol, QHHT, Taipei, and inner work through a trust and inquiry-based experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
