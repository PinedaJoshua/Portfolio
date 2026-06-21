import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Joshua Pineda — Fullstack Developer",
  description:
    "Personal portfolio of Joshua Pineda, a fullstack developer specializing in Next.js, Node.js, and modern web technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-slate-900 text-slate-300 antialiased">
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
          <p>Designed &amp; built by Joshua Pineda · {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  );
}
