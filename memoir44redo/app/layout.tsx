import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Memoir44 Squad - Rules and Scenarios",
  description: "A comprehensive resource for Memoir '44 fans - all rules, terrain, troops, actions, and scenarios in one place",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"
          strategy="beforeInteractive"
        />
        <Navbar />
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          {children}
        </main>
        <footer className="bg-gray-800 text-white py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-2">Contact: isaac@thesheridans.email</p>
            <p className="text-sm text-gray-400">Copyright © 2024 | Designed by Molotovboi</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
