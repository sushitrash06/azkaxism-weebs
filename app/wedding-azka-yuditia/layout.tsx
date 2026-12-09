import type { Metadata, Viewport } from "next";
import "./wedding.css";

export const metadata: Metadata = {
  title: "Azka & Yuditia — The Day Our Story Become Forever",
  description:
    "Undangan Pernikahan Azka Andya Safira, S.Kom & Yuditia, S.Ars • Minggu, 27 Desember 2026 • Gedung Ardya Loka, Jakarta Timur.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://azkaxism.com/wedding-azka-yuditia",
    siteName: "Azka & Yuditia Wedding — Vol. 1",
    title: "Azka & Yuditia — The Day Our Story Become Forever",
    description:
      "Minggu, 27 Desember 2026 • Gedung Ardya Loka, Halim Perdanakusuma, Jakarta Timur.",
    images: [
      {
        url: "/wedding/cover-sakura.jpg",
        width: 1000,
        height: 1400,
        alt: "Azka & Yuditia Wedding — Vol. 1: Wedding Ceremony",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Azka & Yuditia — The Day Our Story Become Forever",
    description:
      "Minggu, 27 Desember 2026 • Gedung Ardya Loka, Halim Perdanakusuma, Jakarta Timur.",
    images: ["/wedding/cover-sakura.jpg"],
  },
  alternates: {
    canonical: "https://azkaxism.com/wedding-azka-yuditia",
  },
  icons: {
    icon: [{ url: "/wedding/wedding-icon.jpg", type: "image/jpeg" }],
    shortcut: "/wedding/wedding-icon.jpg",
    apple: "/wedding/wedding-icon.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#E94E89",
};

export default function WeddingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="wedding-root">{children}</div>;
}
