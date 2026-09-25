import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sherin AI — Secure Intelligence, Reimagined",
  description:
    "Sherin AI — a privacy-first AI platform combining intelligence, automation, memory, security and execution.",
  metadataBase: new URL("https://sherin.tech"),
  openGraph: {
    title: "Sherin AI",
    description: "Secure intelligence. Local-first architecture. Autonomous execution.",
    url: "https://sherin.tech",
    siteName: "Sherin AI",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
