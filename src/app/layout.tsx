import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import localFont from 'next/font/local'
import "./globals.css";

const circularFont = localFont({
  src: './fonts/CircularStd-Book.otf',
  weight: '400',
  style: 'normal',
  variable: '--font-circular',
  display: 'swap',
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
  title: "Supabase Rebuild",
  description: "Landing Page for Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${circularFont.variable} font-circular antialiased selection:bg-brand selection:text-secondary-color`}
      >
        {children}
      </body>
    </html>
  );
}
