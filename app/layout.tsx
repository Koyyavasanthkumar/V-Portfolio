import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap"
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Vasanth Kumar | Frontend Developer",
  description:
    "Premium portfolio for Vasanth Kumar, a frontend developer crafting responsive, polished web experiences with Next.js, TypeScript, and Tailwind CSS.",
  keywords: ["Vasanth Kumar", "Frontend Developer", "Next.js", "TypeScript", "Tailwind CSS", "Portfolio"],
  authors: [{ name: "Vasanth Kumar" }],
  openGraph: {
    title: "Vasanth Kumar | Frontend Developer",
    description: "Modern frontend portfolio featuring services, projects, skills, qualification, and contact details.",
    type: "website",
    images: ["/profile.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
