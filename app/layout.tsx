import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Corgent | AI-Powered PCBA & Electronic Design Platform",
  description:
    "World-class PCBA manufacturing and AI-driven electronic design engineering. From schematic to silicon — intelligent, precise, and at unprecedented speed.",
  keywords: [
    "PCBA",
    "PCB Assembly",
    "Electronic Design",
    "AI Design Agent",
    "SMT",
    "BGA",
    "Circuit Design",
    "Electronics Manufacturing",
  ],
  openGraph: {
    title: "Corgent | AI-Powered PCBA & Electronic Design",
    description:
      "Precision PCBA manufacturing meets AI-driven electronic design engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
