import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Antigravity Spa & Wellness — Luxury Sanctuary",
  description:
    "Antigravity is a premium wellness sanctuary where ancient healing arts meet modern luxury. Experience personalised spa treatments, hammam rituals, and rejuvenating therapies in an oasis of calm.",
  keywords: ["spa", "wellness", "luxury spa", "massage", "hammam", "facial", "hydrotherapy", "aromatherapy", "retreat"],
  openGraph: {
    title: "Antigravity Spa & Wellness — Rediscover Your Inner Balance",
    description:
      "A premium wellness sanctuary offering bespoke treatments crafted for body, mind, and spirit.",
    type: "website",
    siteName: "Antigravity Spa & Wellness",
  },
  twitter: {
    card: "summary_large_image",
    title: "Antigravity Spa & Wellness",
    description: "Luxury wellness sanctuary. Ancient healing meets modern elegance.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
