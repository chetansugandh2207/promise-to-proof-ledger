import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Promise Tracker",
  description: "Track what a company promised and what happened next.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
