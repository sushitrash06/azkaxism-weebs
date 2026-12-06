"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Gift, Heart, MessageCircleHeart, Send, Users } from "lucide-react";
import { WEDDING_DATA } from "../data";

interface WishEntry {
  id: string;
  name: string;
  attendance: "Hadir" | "Masih Ragu" | "Berhalangan";
  guests: number;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = "azka_yuditia_wedding_wishes_v1";

export default function RsvpGuestbook({
  initialGuestName,
  maxGuests = 2,
}: {
  initialGuestName: string;
  maxGuests?: number;
}) {
  const guestOptions = Array.from(
    { length: Math.max(1, maxGuests) },
    (_, i) => i + 1
  );
  const [name, setName] = useState(
    initialGuestName !== "Bapak/Ibu/Saudara/i" ? initialGuestName : ""
  );
  const [attendance, setAttendance] = useState<WishEntry["attendance"]>("Hadir");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState<WishEntry[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setWishes(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;

    const entry: WishEntry = {
      id: `${Date.now()}`,
      name: trimmedName,
      attendance,
      guests: attendance === "Berhalangan" ? 0 : guests,
      message: trimmedMessage,
      createdAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const next = [entry, ...wishes];
    setWishes(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const handleCopyAccount = async (accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedAccount(accountNumber);
      setTimeout(() => setCopiedAccount(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-6">
      {/* RSVP & Wishes Form */}
      <div className="manga-panel p-5 sm:p-6 bg-[#FFF1F6]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <MessageCircleHeart className="w-5 h-5 text-[#E94E89]" />
            <h3 className="font-manga italic text-xl uppercase tracking-wide">
              RSVP & Ucapan Doa
            </h3>
          </div>
          <span className="manga-sfx text-lg -rotate-3">KYAA~!</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-800"
              >
                Nama Lengkap
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tulis nama kamu..."
                className="w-full border-2 border-zinc-900 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor="rsvp-attendance"
                  className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-800"
                >
                  Kehadiran
                </label>
                <select
                  id="rsvp-attendance"
                  value={attendance}
                  onChange={(e) =>
                    setAttendance(e.target.value as WishEntry["attendance"])
                  }
                  className="w-full border-2 border-zinc-900 bg-white px-2.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
                >
                  <option value="Hadir">Hadir</option>
                  <option value="Masih Ragu">Masih Ragu</option>
                  <option value="Berhalangan">Berhalangan</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="rsvp-guests"
                  className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-800"
                >
                  Tamu
                </label>
                <select
                  id="rsvp-guests"
                  value={guests}
                  disabled={attendance === "Berhalangan"}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full border-2 border-zinc-900 bg-white px-2.5 py-2 text-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
                >
                  {guestOptions.map((count) => (
                    <option key={count} value={count}>
                      {count} Orang
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="rsvp-message"
              className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-800"
            >
              Ucapan & Doa Restu
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Selamat menempuh hidup baru Azka & Yuditia! Semoga sakinah, mawaddah, warahmah..."
              className="w-full border-2 border-zinc-900 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 border-2 border-zinc-900 bg-[#E94E89] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_#18181b] hover:bg-[#BE185D] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Kirim Ucapan
            </button>

            {submitted && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#BE185D]">
                <Heart className="w-4 h-4 fill-[#E94E89] text-[#E94E89]" />
                Terima kasih! Ucapanmu sudah ditambahkan.
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Speech-bubble Wishes Feed */}
      {wishes.length > 0 && (
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-zinc-600 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#E94E89]" />
            Buku Tamu ({wishes.length})
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {wishes.map((wish) => (
              <div key={wish.id} className="manga-speech-bubble p-4">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="font-bold text-sm text-zinc-900">{wish.name}</div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 border border-zinc-900 ${
                      wish.attendance === "Hadir"
                        ? "bg-emerald-100 text-emerald-900"
                        : wish.attendance === "Masih Ragu"
                          ? "bg-amber-100 text-amber-900"
                          : "bg-zinc-100 text-zinc-700"
                    }`}
                  >
                    {wish.attendance}
                  </span>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  “{wish.message}”
                </p>
                <div className="mt-2 text-[10px] text-zinc-400 font-medium">
                  {wish.createdAt}
                  {wish.guests > 0 ? ` • ${wish.guests} orang` : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Digital Envelope */}
      {WEDDING_DATA.giftAccounts.length > 0 && (
        <div className="manga-panel p-5 bg-white">
          <div className="flex items-center gap-2 mb-3">
            <Gift className="w-5 h-5 text-[#E94E89]" />
            <h3 className="font-manga italic text-xl uppercase tracking-wide">
              Wedding Gift / Amplop Digital
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {WEDDING_DATA.giftAccounts.map((acc) => (
              <div
                key={acc.accountNumber}
                className="border-2 border-zinc-900 p-3.5 bg-[#FFFDF9] flex items-center justify-between gap-3 shadow-[3px_3px_0px_0px_#18181b]"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase text-[#E94E89]">
                    {acc.bank}
                  </div>
                  <div className="font-mono font-bold text-sm sm:text-base text-zinc-900 select-all">
                    {acc.accountNumber}
                  </div>
                  {acc.accountName && (
                    <div className="text-xs text-zinc-600">
                      a.n. {acc.accountName}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyAccount(acc.accountNumber)}
                  className="border-2 border-zinc-900 bg-white hover:bg-[#FFF1F6] px-2.5 py-1.5 text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer shadow-[2px_2px_0px_0px_#18181b] active:translate-y-0.5 active:shadow-none transition-all"
                >
                  {copiedAccount === acc.accountNumber ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" /> Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Salin
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
