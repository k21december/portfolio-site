import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krishaan Somwanshi | Portfolio",
  description: "Computer Engineering student at Northeastern. Software, quantitative modeling and hardware projects.",
  openGraph: {
    title: "Krishaan Somwanshi | Portfolio",
    description: "Computer Engineering student at Northeastern. Software, quantitative modeling and hardware projects.",
    images: ["/images/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishaan Somwanshi | Portfolio",
    description: "Computer Engineering student at Northeastern. Software, quantitative modeling and hardware projects.",
    images: ["/images/og-default.png"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground">{children}</body>
    </html>
  );
}
