import "./globals.css";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LINKS } from "@/lib/data/links";
import React from "react";

const body = Instrument_Sans({ subsets: ["latin"], display: "swap" });
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Mozammil Raja — Full-Stack Developer | React, Next.js, Node.js",
  description:
    "5+ years building high-performance web apps with React, Next.js, Node.js & MongoDB. View my projects and hire me for your next role.",
  metadataBase: new URL("https://mozammil-portfolio.vercel.app/"),
  alternates: {
    canonical: "https://mozammil-portfolio.vercel.app/",
  },
  keywords: ["Full-Stack Developer", "Frontend Developer", "React Developer", "Next.js Developer", "Node.js Developer", "MongoDB", "TypeScript", "Delhi NCR", "Remote Developer"],
  authors: [{ name: "Mozammil Raja", url: "https://mozammil-portfolio.vercel.app" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Mozammil Raja — Full-Stack Developer | React, Next.js, Node.js",
    description:
      "5+ years building web apps with React, Next.js, Node.js & MongoDB. View projects and hire me.",
    url: "https://mozammil-portfolio.vercel.app/",
    siteName: "Mozammil Raja Portfolio",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Mozammil Raja, Full-Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mozammil Raja — Full-Stack Developer | React, Next.js, Node.js",
    description:
      "5+ years building web apps with React, Next.js, Node.js & MongoDB. View projects and hire me.",
    images: ["/og.png"],
    creator: "@MozammilRaja",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mozammil Raja",
    url: "https://mozammil-portfolio.vercel.app/",
    jobTitle: "Full-Stack Developer",
    sameAs: [
      LINKS.linkedin,
      LINKS.github,
    ],
    image: "https://mozammil-portfolio.vercel.app/profile.webp",
    knowsAbout: ["React", "Next.js", "Node.js", "MongoDB", "TypeScript", "JavaScript"],
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${body.className} ${display.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange={false}>
          {/* Skip link for keyboard accessibility */}
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
