import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cafe Good Samaritans | Cozy Aesthetic Cafe in Ranchi",
  description: "Experience the best cozy café in Ranchi with aesthetic interiors, swing seating, Italian snacks, and premium coffee. Your perfect hangout spot for dates, friends, and conversations.",
  keywords: [
    "best cafe in Ranchi",
    "aesthetic cafe Ranchi",
    "couple cafe Ranchi",
    "cozy cafe Ranchi",
    "coffee shop Ranchi",
    "Italian cafe Ranchi",
    "instagrammable cafe"
  ],
  openGraph: {
    title: "Cafe Good Samaritans | Cozy Aesthetic Cafe in Ranchi",
    description: "A warm, cozy escape in the heart of Ranchi with aesthetic interiors and comfort food.",
    url: "https://cafegoodsamaritans.com",
    siteName: "Cafe Good Samaritans",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="theme-color" content="#E8D8C4" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F8F5F1] dark:bg-[#1A1A1A]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
