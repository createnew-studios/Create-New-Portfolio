// Root layout and persistent navigation.
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { siteName, siteUrl, siteDescription, socialDescription, socialImage } from "@/utils/siteMetadata";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { McLaren } from "next/font/google";
import SecurityBlocker from "@/components/securityBlocker";
import TopBar from "@/components/topbar";
import ScrollReveal from "@/components/scrollReveal";

const mcLaren = McLaren({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: "%s | Create New Studio" },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName,
    url: "/",
    title: siteName,
    description: socialDescription,
    locale: "en_US",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: socialDescription,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-[#071E23]`}
      >
        <SecurityBlocker />
        <TopBar />
        {children}
        <ScrollReveal />
        {/* Page-view analytics only on the live production deployment. */}
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
