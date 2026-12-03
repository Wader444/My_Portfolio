import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Cherish Yepuru — AI & Data Engineering Student",
  description:
    "Portfolio of Cherish Yepuru — AI & data engineering student at Vardhaman College of Engineering. Global Top 49, AgentX Hackathon 2026. Neo4j graph stack, Azure certified, hackathon builder.",
  keywords: ["Cherish Yepuru", "portfolio", "AI", "data engineering", "Neo4j", "Azure", "hackathon", "Vardhaman College"],
  authors: [{ name: "Cherish Yepuru" }],
  openGraph: {
    title: "Cherish Yepuru — AI & Data Engineering Student",
    description:
      "Global Top 49 — AgentX Hackathon 2026. Neo4j graph stack, Azure certified, hackathon builder.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
