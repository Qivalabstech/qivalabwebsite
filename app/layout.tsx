import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "QIVA Labs — AI-Powered WhatsApp Automation for Mandi Traders",
  description:
    "QIVA runs smart WhatsApp bots under your own number — handling orders, rate queries, and follow-ups 24/7 in real mandi language. Built for wholesale traders and arhtiyas across India.",
  keywords:
    "WhatsApp automation India, mandi CRM, arhtiya software, wholesale trader app, AI WhatsApp bot, mandi business software, QIVA Labs",
  authors: [{ name: "QIVA Labs" }],
  openGraph: {
    title: "QIVA Labs — AI WhatsApp Automation for Mandi Traders",
    description:
      "Smart WhatsApp bots for wholesale mandi businesses. Handle orders, rates & follow-ups 24/7 — no extra staff needed.",
    url: "https://qivalabs.com",
    siteName: "QIVA Labs",
    type: "website",
    images: [{ url: "https://qivalabs.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "QIVA Labs — AI WhatsApp Automation for Mandi Traders",
    description: "Smart WhatsApp bots for wholesale mandi businesses.",
  },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://qivalabs.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
