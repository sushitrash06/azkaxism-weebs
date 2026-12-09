import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WeddingInvitation from "../components/WeddingInvitation";
import { findGuestByPathSegment } from "../guests";

interface WeddingGuestPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: WeddingGuestPageProps): Promise<Metadata> {
  const { slug } = await params;
  const guest = findGuestByPathSegment(slug);

  if (!guest) {
    return {
      title: "404 — Undangan Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Azka & Yuditia — Undangan untuk ${guest.displayName}`,
    description: `Undangan Pernikahan Azka Andya Safira, S.Kom & Yuditia, S.Ars • Minggu, 27 Desember 2026 • Gedung Ardya Loka, Jakarta Timur.`,
    robots: {
      index: false,
      follow: false,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: `https://azkaxism.com/wedding-azka-yuditia/${slug}`,
      siteName: "Azka & Yuditia Wedding — Vol. 1",
      title: `Azka & Yuditia — Undangan untuk ${guest.displayName}`,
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
    alternates: {
      canonical: `https://azkaxism.com/wedding-azka-yuditia/${slug}`,
    },
    icons: {
      icon: [{ url: "/wedding/wedding-icon.jpg", type: "image/jpeg" }],
      shortcut: "/wedding/wedding-icon.jpg",
      apple: "/wedding/wedding-icon.jpg",
    },
  };
}

export default async function WeddingGuestPage({
  params,
}: WeddingGuestPageProps) {
  const { slug } = await params;
  const guest = findGuestByPathSegment(slug);

  if (!guest) {
    notFound();
  }

  return (
    <WeddingInvitation
      guestName={guest.displayName}
      maxGuests={guest.maxGuests ?? 2}
    />
  );
}
