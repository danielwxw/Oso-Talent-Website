import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "OSO Talent | Skilled Trades Staffing for Data Centers",
    template: "%s | OSO Talent",
  },
  description:
    "OSO Talent connects skilled trades workers with data center projects. Electricians, HVAC techs, controls specialists for construction and operations. Fast placement, verified credentials, OSHA-certified.",
  keywords: [
    "data center staffing",
    "skilled trades staffing",
    "electrician jobs",
    "HVAC technician jobs",
    "data center construction",
    "critical facilities staffing",
    "data center jobs",
    "trade workers",
  ],
  authors: [{ name: "OSO Talent" }],
  openGraph: {
    title: "OSO Talent | Skilled Trades Staffing for Data Centers",
    description:
      "Connect with data center jobs or find qualified skilled trades workers. Fast placement, verified credentials, safety-first.",
    type: "website",
    locale: "en_US",
    siteName: "OSO Talent",
  },
  twitter: {
    card: "summary_large_image",
    title: "OSO Talent | Skilled Trades Staffing for Data Centers",
    description:
      "Connect with data center jobs or find qualified skilled trades workers. Fast placement, verified credentials, safety-first.",
  },
  robots: {
    index: true,
    follow: true,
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
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
