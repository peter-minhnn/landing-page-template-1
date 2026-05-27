import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/layout/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "700"],
});

export const metadata: Metadata = {
  title: "Genie Solution — Engineered Software. Delivered.",
  description:
    "Custom software engineering, cloud infrastructure, AI/ML, and dedicated development teams. Built with precision. Delivered with power.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-canvas text-on-dark antialiased">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
