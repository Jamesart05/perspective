import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Cormorant_Garamond } from 'next/font/google'
import "./globals.css";

// layout.tsx
const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-cormorant'
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Perspective",
  description: "A comprehensive blog site",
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
      <body  className={`min-h-full flex flex-col ${cormorant.variable}`}>{children}</body>
    </html>
  );
}
