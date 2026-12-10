import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADFUNNEL OS | Marketing Platform",
  description:
    "Manage landing pages, campaigns, tracking, conversions and analytics in one platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
