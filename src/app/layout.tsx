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
  title: "Antigravity | Premium Motion & Creative Engineering Lab",
  description: "An avant-garde digital engineering studio crafting liquid motions, spatial layout interfaces, and smooth scrolling aesthetics with physics-based spring calculations.",
  keywords: ["Next.js", "Framer Motion", "GSAP ScrollTrigger", "Lenis Smooth Scroll", "Creative Portfolio", "3D Web Animations"],
  authors: [{ name: "Antigravity Labs" }],
  openGraph: {
    title: "Antigravity | Premium Motion & Creative Engineering Lab",
    description: "An avant-garde digital engineering studio crafting liquid motions, spatial layout interfaces, and smooth scrolling aesthetics.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased select-none scroll-smooth`}
    >
      <body className="min-h-full bg-[#fafaf9] text-[#1c2024] flex flex-col antialiased overflow-x-hidden selection:bg-[#0d6852]/10 selection:text-[#0d6852]">
        {children}
      </body>
    </html>
  );
}
