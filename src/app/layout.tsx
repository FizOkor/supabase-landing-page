import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import localFont from 'next/font/local'
import "./globals.css";

const customFont = localFont({
  src: [
     {
      path: './fonts/CircularStd-Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/CustomFont-Book.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/CustomFont-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/CircularStd-Bold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/CircularStd-BoldItalic.otf',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: '--custom-font',
  display: 'swap',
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
    <html lang="en" className={customFont.variable}>
      <body
        className={`antialiased selection:bg-brand selection:text-secondary-color`}
      >
        {children}
      </body>
    </html>
  );
}
