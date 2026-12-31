import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import { profile } from "@/data/profile";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.bio,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        {/* Counts visits without cookies (Umami), only on the live site */}
        <Script
          src="https://stats.207-11-163-143.sslip.io/script.js"
          data-website-id="031470c8-c322-4652-b1c0-18e84dc32a3b"
          data-domains="207-11-163-143.sslip.io"
          data-exclude-search="true"
        />
      </body>
    </html>
  );
}
