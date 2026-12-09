import type { Metadata, Viewport } from "next";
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
  title: "Azka Andya Safira | Fullstack Weebs",
  description: "Frontend Engineer with 4+ years of experience. Specialized in Next.js, React, and modern web development. Bringing sleek interfaces and solid code to the table.",
  keywords: ["Frontend Developer", "Next.js", "React", "Web Developer", "UI/UX", "Bekasi"],
  authors: [{ name: "Azka Andya Safira" }],
  creator: "Azka Andya Safira",
  metadataBase: new URL("https://azkaxism.com"),
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://azkaxism.com",
    siteName: "Azka Andya Safira - Frontend Developer",
    title: "Azka Andya Safira | Fullstack Weebs",
    description: "Frontend Engineer with 4+ years of experience. Specialized in Next.js, React, and modern web development.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Azka Andya Safira",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Azka Andya Safira | Frontend Developer",
    description: "Frontend Engineer with 4+ years of experience in Next.js and React.",
    creator: "@azkaxism",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://azkaxism.com",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFD21E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
