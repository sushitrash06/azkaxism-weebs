import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import WeddingInvitation from "../components/WeddingInvitation";
import { findGuestByPathSegment } from "../guests";

interface WeddingGuestPageProps {
  params: Promise<{ slug: string }>;
}

async function getRequestOrigin(): Promise<string> {
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host");
  const proto = hdrs.get("x-forwarded-proto") || "https";
  if (host && !host.includes("localhost") && !host.startsWith("127.0.0.1")) {
    return `${proto}://${host}`;
  }
  return "https://azkaxism.com";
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

  const origin = await getRequestOrigin();
  const pageUrl = `${origin}/wedding-azka-yuditia/${slug}`;
  const ogImageUrl = `${origin}/wedding/og-wedding.jpg`;
  const title = "The Wedding of Azka & Yuditia";
  const description = `Minggu, 27 Desember 2026 • Kepada Yth. ${guest.displayName}`;

  return {
    title: `${title} — ${guest.displayName}`,
    description,
    robots: {
      index: false,
      follow: false,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: pageUrl,
      siteName: new URL(origin).hostname,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 764,
          height: 764,
          type: "image/jpeg",
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: pageUrl,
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
      guestSide={guest.side ?? "azka"}
      maxGuests={guest.maxGuests ?? 2}
    />
  );
}
