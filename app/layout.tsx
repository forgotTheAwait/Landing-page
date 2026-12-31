import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PageTear from "@/components/ui/PageTear";
import FloatingIcons from "@/components/ui/FloatingIcons";
import { Analytics } from "@vercel/analytics/next";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Alireza — Computer Science Student",
  description:
    "Alireza's portfolio. A Computer Science student building modern web experiences with clean design and animations.",
  keywords: [
    "Alireza",
    "Developer",
    "Computer Science",
    "Next.js",
    "TypeScript",
    "Web Development",
  ],
  authors: [{ name: "Alireza" }],
  creator: "Alireza",
  openGraph: {
    title: "Alireza — Computer Science Student",
    description: "Building things until they feel right.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <FloatingIcons />
        {children}
        <PageTear />
        <Analytics />
      </body>
    </html>
  );
}