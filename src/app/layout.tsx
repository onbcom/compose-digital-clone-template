import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import { FreeCallButton } from "@/components/FreeCallButton";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Advertiser.com — Paid Ads for HVAC, Plumbing & Electrical Companies",
  description:
    "Stronger ad creatives, cleaner campaign setup, and ongoing management that books more qualified jobs for established HVAC, plumbing, and electrical companies.",
  icons: {
    icon: "/seo/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body className="min-h-screen bg-page text-foreground font-sans">
        <Header />
        <main>{children}</main>
        <FooterSection />
        <FreeCallButton />
      </body>
    </html>
  );
}
