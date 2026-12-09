"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Gift,
  Heart,
  Image as ImageIcon,
  Loader2,
  MessageCircleHeart,
  Search,
  Send,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { WEDDING_DATA } from "../data";
import {
  createWeddingRsvp,
  fetchWeddingRsvps,
  type AttendanceStatus,
  type WeddingRsvpItem,
  type WeddingRsvpMeta,
  type WeddingRsvpSummary,
} from "../rsvp-api";

const PAGE_LIMIT = 10;

const PRESET_GIFS = [
  {
    label: "Cheers & Celebrate",
    url: "https://media.giphy.com/media/3oz8xAFtqoOUUrsh7W/giphy.gif",
  },
  {
    label: "Chibi Azka & Yuditia",
    url: "https://azkaxism.com/wedding/chibi-run.gif",
  },
];

const GIPHY_API_KEY = process.env.NEXT_PUBLIC_GIPHY_API_KEY || "";

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function formatCreatedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSeconds >= 0 && diffSeconds < 60) return "Baru saja";
  if (diffSeconds >= 60 && diffSeconds < 3600) {
    return `${Math.floor(diffSeconds / 60)} menit lalu`;
  }
  if (diffSeconds >= 3600 && diffSeconds < 86400) {
    return `${Math.floor(diffSeconds / 3600)} jam lalu`;
  }

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function attendanceBadge(status: AttendanceStatus): {
  label: string;
  className: string;
} {
  switch (status) {
    case "HADIR":
      return {
        label: "Hadir",
        className: "bg-emerald-100 text-emerald-900",
      };
    case "TIDAK_HADIR":
      return {
        label: "Tidak Hadir",
        className: "bg-zinc-100 text-zinc-700",
      };
    case "RAGU":
      return {
        label: "Ragu-ragu",
        className: "bg-amber-100 text-amber-900",
      };
  }
}

function GifAttachment({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);

  if (!isValidHttpUrl(src)) return null;

  if (failed) {
    return (
      <div className="mt-2 border border-dashed border-zinc-300 bg-zinc-50 px-3 py-2 text-[11px] text-zinc-500">
        GIF tidak dapat dimuat.
      </div>
    );
  }

  return (
    <div className="mt-2.5 border-2 border-zinc-900 bg-zinc-50 overflow-hidden inline-block max-w-full">
      <img
        src={src}
        alt="GIF Ucapan"
        loading="lazy"
        onError={() => setFailed(true)}
        className="max-h-48 w-auto max-w-full object-contain block"
      />
    </div>
  );
}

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

  // Form states
  const [fullName, setFullName] = useState(
    initialGuestName !== "Bapak/Ibu/Saudara/i" ? initialGuestName : ""
  );
  const [attendance, setAttendance] = useState<AttendanceStatus>("HADIR");
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState("");
  const [gifOpen, setGifOpen] = useState(false);
  const [gifUrlInput, setGifUrlInput] = useState("");
  const [selectedGifUrl, setSelectedGifUrl] = useState("");
  const [gifPreviewError, setGifPreviewError] = useState(false);
  const [giphyQuery, setGiphyQuery] = useState("");
  const [giphyResults, setGiphyResults] = useState<
    { id: string; title: string; url: string }[]
  >([]);
  const [giphyLoading, setGiphyLoading] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // List states
  const [wishes, setWishes] = useState<WeddingRsvpItem[]>([]);
  const [meta, setMeta] = useState<WeddingRsvpMeta>({
    total: 0,
    page: 1,
    limit: PAGE_LIMIT,
    totalPages: 1,
  });
  const [summary, setSummary] = useState<WeddingRsvpSummary>({
    totalRsvp: 0,
    totalHadir: 0,
    totalTidakHadir: 0,
    totalRagu: 0,
    totalTamuHadir: 0,
  });
  const [filterAttendance, setFilterAttendance] = useState<
    "ALL" | AttendanceStatus
  >("ALL");
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const loadRsvps = useCallback(
    async ({
      page,
      append,
      attendanceFilter,
      search,
    }: {
      page: number;
      append: boolean;
      attendanceFilter: "ALL" | AttendanceStatus;
      search: string;
    }) => {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoadingList(true);
      }
      setListError(null);

      try {
        const res = await fetchWeddingRsvps({
          page,
          limit: PAGE_LIMIT,
          attendance:
            attendanceFilter === "ALL" ? undefined : attendanceFilter,
          search: search || undefined,
        });

        setWishes((prev) => (append ? [...prev, ...res.data] : res.data));
        setMeta(res.meta);
        setSummary(res.summary);
      } catch (err) {
        setListError(
          err instanceof Error ? err.message : "Gagal memuat daftar ucapan."
        );
      } finally {
        setLoadingList(false);
        setLoadingMore(false);
      }
    },
    []
  );

  useEffect(() => {
    loadRsvps({
      page: 1,
      append: false,
      attendanceFilter: filterAttendance,
      search: appliedSearch,
    });
  }, [filterAttendance, appliedSearch, loadRsvps]);

  const handleAttendanceChange = (nextStatus: AttendanceStatus) => {
    setAttendance(nextStatus);
    if (nextStatus === "TIDAK_HADIR") {
      setGuestCount(0);
    } else if (guestCount === 0) {
      setGuestCount(1);
    }
  };

  const handleApplyGifUrl = (url: string) => {
    const trimmed = url.trim();
    setGifUrlInput(trimmed);
    setGifPreviewError(false);
    setSubmitError(null);
    if (!trimmed) {
      setSelectedGifUrl("");
      return;
    }
    if (!isValidHttpUrl(trimmed)) {
      setSelectedGifUrl("");
      setSubmitError("URL GIF harus diawali dengan http:// atau https://.");
      return;
    }
    if (trimmed.length > 500) {
      setSelectedGifUrl("");
      setSubmitError("URL GIF maksimal 500 karakter.");
      return;
    }
    setSelectedGifUrl(trimmed);
  };

  const handleClearGif = () => {
    setGifUrlInput("");
    setSelectedGifUrl("");
    setGifPreviewError(false);
  };

  const handleSearchGiphy = async () => {
    const q = giphyQuery.trim();
    if (!GIPHY_API_KEY || !q) return;
    setGiphyLoading(true);
    try {
      const params = new URLSearchParams({
        api_key: GIPHY_API_KEY,
        q,
        limit: "8",
        rating: "g",
      });
      const res = await fetch(
        `https://api.giphy.com/v1/gifs/search?${params.toString()}`
      );
      const data = await res.json();
      const items = (data?.data ?? []).map(
        (g: {
          id: string;
          title?: string;
          images?: { fixed_height?: { url?: string } };
        }) => ({
          id: g.id,
          title: g.title || "GIF",
          url: g.images?.fixed_height?.url || "",
        })
      );
      setGiphyResults(items.filter((it: { url: string }) => it.url));
    } catch {
      setGiphyResults([]);
    } finally {
      setGiphyLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);

    const trimmedName = fullName.trim();
    const trimmedMessage = message.trim();
    const pendingGif = (selectedGifUrl || gifUrlInput).trim();

    if (!trimmedName) {
      setSubmitError("Nama lengkap wajib diisi.");
      return;
    }
    if (trimmedName.length > 120) {
      setSubmitError("Nama lengkap maksimal 120 karakter.");
      return;
    }
    if (!trimmedMessage && !pendingGif) {
      setSubmitError("Tulis ucapan/doa atau pilih GIF terlebih dahulu.");
      return;
    }
    if (trimmedMessage.length > 1000) {
      setSubmitError("Ucapan maksimal 1000 karakter.");
      return;
    }
    if (pendingGif) {
      if (!isValidHttpUrl(pendingGif)) {
        setSubmitError("URL GIF harus diawali dengan http:// atau https://.");
        return;
      }
      if (pendingGif.length > 500) {
        setSubmitError("URL GIF maksimal 500 karakter.");
        return;
      }
    }

    const finalGuestCount = attendance === "TIDAK_HADIR" ? 0 : guestCount;

    setSubmitting(true);
    try {
      await createWeddingRsvp({
        fullName: trimmedName,
        attendance,
        guestCount: finalGuestCount,
        ...(trimmedMessage ? { message: trimmedMessage } : {}),
        ...(pendingGif ? { gifUrl: pendingGif } : {}),
      });

      setMessage("");
      handleClearGif();
      setGifOpen(false);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 4500);

      if (filterAttendance !== "ALL" && filterAttendance !== attendance) {
        setFilterAttendance("ALL");
      } else if (appliedSearch) {
        setSearchInput("");
        setAppliedSearch("");
      } else {
        await loadRsvps({
          page: 1,
          append: false,
          attendanceFilter: filterAttendance,
          search: appliedSearch,
        });
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat mengirim ucapan."
      );
    } finally {
      setSubmitting(false);
    }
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
              RSVP &amp; Ucapan Doa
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
                maxLength={120}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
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
                    handleAttendanceChange(e.target.value as AttendanceStatus)
                  }
                  className="w-full border-2 border-zinc-900 bg-white px-2.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
                >
                  <option value="HADIR">Hadir</option>
                  <option value="RAGU">Ragu-ragu</option>
                  <option value="TIDAK_HADIR">Tidak Hadir</option>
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
                  value={attendance === "TIDAK_HADIR" ? 0 : guestCount}
                  disabled={attendance === "TIDAK_HADIR"}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full border-2 border-zinc-900 bg-white px-2.5 py-2 text-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
                >
                  {attendance === "TIDAK_HADIR" ? (
                    <option value={0}>0 Orang</option>
                  ) : (
                    guestOptions.map((count) => (
                      <option key={count} value={count}>
                        {count} Orang
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <label
                htmlFor="rsvp-message"
                className="block text-xs font-bold uppercase tracking-wider text-zinc-800"
              >
                Ucapan &amp; Doa Restu
              </label>
              <span className="text-[10px] font-medium text-zinc-500">
                {selectedGifUrl ? "Opsional (GIF dipilih)" : `${message.length}/1000`}
              </span>
            </div>
            <textarea
              id="rsvp-message"
              rows={3}
              maxLength={1000}
              required={!selectedGifUrl}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Selamat menempuh hidup baru Azka & Yuditia! Semoga sakinah, mawaddah, warahmah..."
              className="w-full border-2 border-zinc-900 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
            />
          </div>

          {/* GIF Picker & URL Input */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setGifOpen((prev) => !prev)}
                className={`border-2 border-zinc-900 px-3 py-1.5 text-xs font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  gifOpen || selectedGifUrl
                    ? "bg-zinc-900 text-white"
                    : "bg-white hover:bg-pink-50 text-zinc-800"
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                {selectedGifUrl ? "Ganti GIF" : "Tambah GIF (Opsional)"}
              </button>

              {selectedGifUrl && (
                <button
                  type="button"
                  onClick={handleClearGif}
                  className="text-xs font-bold text-red-600 hover:text-red-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus GIF
                </button>
              )}
            </div>

            {gifOpen && (
              <div className="border-2 border-zinc-900 bg-white p-3.5 space-y-3 shadow-[3px_3px_0px_0px_#18181b]">
                {/* Preset GIFs */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                    Pilih GIF Cepat
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PRESET_GIFS.map((preset) => {
                      const isActive = selectedGifUrl === preset.url;
                      return (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() => handleApplyGifUrl(preset.url)}
                          className={`border-2 border-zinc-900 p-1.5 flex items-center gap-2 text-xs font-bold cursor-pointer transition-all ${
                            isActive
                              ? "bg-[#FFF1F6] ring-2 ring-[#E94E89]"
                              : "bg-white hover:bg-zinc-50"
                          }`}
                        >
                          <img
                            src={preset.url}
                            alt={preset.label}
                            className="w-10 h-10 object-cover border border-zinc-300"
                          />
                          <span className="pr-1">{preset.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Live GIPHY Search if NEXT_PUBLIC_GIPHY_API_KEY is set */}
                {GIPHY_API_KEY && (
                  <div className="space-y-2 pt-1 border-t border-zinc-200">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                      Cari GIF di GIPHY
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={giphyQuery}
                        onChange={(e) => setGiphyQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleSearchGiphy();
                          }
                        }}
                        placeholder="Cari: wedding, love, clap..."
                        className="flex-1 border-2 border-zinc-900 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
                      />
                      <button
                        type="button"
                        onClick={handleSearchGiphy}
                        disabled={giphyLoading}
                        className="border-2 border-zinc-900 bg-[#E94E89] text-white px-3 py-1.5 text-xs font-bold uppercase cursor-pointer"
                      >
                        {giphyLoading ? "..." : "Cari"}
                      </button>
                    </div>
                    {giphyResults.length > 0 && (
                      <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto">
                        {giphyResults.map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => handleApplyGifUrl(g.url)}
                            className="border border-zinc-900 overflow-hidden hover:ring-2 hover:ring-[#E94E89] cursor-pointer"
                          >
                            <img
                              src={g.url}
                              alt={g.title}
                              className="w-full h-16 object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Paste custom GIF URL */}
                <div className="space-y-1 pt-1 border-t border-zinc-200">
                  <label
                    htmlFor="rsvp-gif-url"
                    className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600"
                  >
                    Atau Tempel URL GIF (GIPHY / Tenor)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="rsvp-gif-url"
                      type="url"
                      maxLength={500}
                      value={gifUrlInput}
                      onChange={(e) => handleApplyGifUrl(e.target.value)}
                      placeholder="https://media.giphy.com/media/.../giphy.gif"
                      className="flex-1 border-2 border-zinc-900 bg-white px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
                    />
                    {gifUrlInput && (
                      <button
                        type="button"
                        onClick={handleClearGif}
                        aria-label="Bersihkan URL GIF"
                        className="border-2 border-zinc-900 px-2 bg-zinc-50 hover:bg-zinc-100 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="text-[10px] text-zinc-500">
                    Harus berupa link gambar langsung diawali <code>https://</code> atau <code>http://</code>.
                  </p>
                </div>
              </div>
            )}

            {/* Selected GIF Live Preview */}
            {selectedGifUrl && (
              <div className="border-2 border-zinc-900 bg-white p-2.5 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#BE185D]">
                    Preview GIF Terpilih
                  </div>
                  {gifPreviewError ? (
                    <div className="text-xs text-red-600 font-medium">
                      Gambar gagal dimuat. Pastikan URL mengarah ke file GIF langsung.
                    </div>
                  ) : (
                    <img
                      src={selectedGifUrl}
                      alt="Preview GIF ucapan"
                      onError={() => setGifPreviewError(true)}
                      className="max-h-40 w-auto max-w-full object-contain border border-zinc-200"
                    />
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClearGif}
                  aria-label="Hapus GIF"
                  className="border border-zinc-900 p-1 hover:bg-red-50 text-zinc-700 hover:text-red-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Validation / API Error */}
          {submitError && (
            <div
              role="alert"
              className="border-2 border-zinc-900 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 border-2 border-zinc-900 bg-[#E94E89] disabled:opacity-60 text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_#18181b] hover:bg-[#BE185D] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Kirim Ucapan
                </>
              )}
            </button>

            {submitSuccess && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#BE185D]">
                <Heart className="w-4 h-4 fill-[#E94E89] text-[#E94E89]" />
                Terima kasih! Ucapan &amp; RSVP kamu sudah tersimpan.
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Attendance Summary Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          {
            label: "Hadir",
            value: summary.totalHadir,
            accent: "bg-emerald-50 text-emerald-900",
          },
          {
            label: "Tamu Hadir",
            value: summary.totalTamuHadir,
            accent: "bg-[#FFF1F6] text-[#BE185D]",
          },
          {
            label: "Ragu-ragu",
            value: summary.totalRagu,
            accent: "bg-amber-50 text-amber-900",
          },
          {
            label: "Tidak Hadir",
            value: summary.totalTidakHadir,
            accent: "bg-zinc-100 text-zinc-800",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`border-2 border-zinc-900 p-3 text-center shadow-[3px_3px_0px_0px_#18181b] ${stat.accent}`}
          >
            <div className="font-manga text-2xl font-bold leading-none">
              {stat.value}
            </div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Guestbook Filter, Search & Feed */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-zinc-700 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#E94E89]" />
            Buku Tamu ({meta.total})
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { value: "ALL", label: "Semua" },
                { value: "HADIR", label: "Hadir" },
                { value: "RAGU", label: "Ragu-ragu" },
                { value: "TIDAK_HADIR", label: "Tidak Hadir" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setFilterAttendance(tab.value)}
                className={`border-2 border-zinc-900 px-2.5 py-1 text-[11px] font-bold uppercase cursor-pointer transition-colors ${
                  filterAttendance === tab.value
                    ? "bg-[#E94E89] text-white"
                    : "bg-white hover:bg-[#FFF1F6] text-zinc-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  setAppliedSearch(searchInput.trim());
                }
              }}
              placeholder="Cari nama tamu atau isi ucapan..."
              className="w-full border-2 border-zinc-900 bg-white pl-8 pr-8 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E94E89]"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setAppliedSearch("");
                }}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-800 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setAppliedSearch(searchInput.trim())}
            className="border-2 border-zinc-900 bg-white hover:bg-[#FFF1F6] px-3 py-1.5 text-xs font-bold uppercase cursor-pointer"
          >
            Cari
          </button>
        </div>

        {/* List Error */}
        {listError && (
          <div className="border-2 border-zinc-900 bg-amber-50 p-3 text-xs font-medium text-amber-900 flex items-center justify-between gap-2">
            <span>{listError}</span>
            <button
              type="button"
              onClick={() =>
                loadRsvps({
                  page: 1,
                  append: false,
                  attendanceFilter: filterAttendance,
                  search: appliedSearch,
                })
              }
              className="border border-zinc-900 bg-white px-2.5 py-1 font-bold uppercase cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* Loading State */}
        {loadingList ? (
          <div className="manga-panel p-8 bg-white flex flex-col items-center justify-center gap-2 text-xs font-bold text-zinc-500">
            <Loader2 className="w-5 h-5 animate-spin text-[#E94E89]" />
            Memuat ucapan &amp; doa tamu...
          </div>
        ) : wishes.length === 0 ? (
          <div className="manga-panel p-6 bg-white text-center text-xs sm:text-sm text-zinc-500">
            {appliedSearch || filterAttendance !== "ALL"
              ? "Belum ada ucapan yang cocok dengan filter ini."
              : "Belum ada ucapan. Jadilah yang pertama mengirim doa restu!"}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {wishes.map((wish) => {
                const badge = attendanceBadge(wish.attendance);
                return (
                  <div key={wish.id} className="manga-speech-bubble p-4">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="font-bold text-sm text-zinc-900 break-words">
                        {wish.fullName}
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 border border-zinc-900 shrink-0 ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    {wish.message && (
                      <p className="text-sm text-zinc-700 leading-relaxed whitespace-pre-line break-words">
                        “{wish.message}”
                      </p>
                    )}

                    {wish.gifUrl && <GifAttachment src={wish.gifUrl} />}

                    <div className="mt-2.5 text-[10px] text-zinc-400 font-medium flex items-center justify-between gap-2">
                      <span>{formatCreatedAt(wish.createdAt)}</span>
                      {wish.attendance === "HADIR" && wish.guestCount > 0 && (
                        <span className="font-bold text-zinc-600">
                          {wish.guestCount} Orang
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {meta.page < meta.totalPages && (
              <div className="text-center pt-1">
                <button
                  type="button"
                  disabled={loadingMore}
                  onClick={() =>
                    loadRsvps({
                      page: meta.page + 1,
                      append: true,
                      attendanceFilter: filterAttendance,
                      search: appliedSearch,
                    })
                  }
                  className="inline-flex items-center gap-2 border-2 border-zinc-900 bg-white hover:bg-[#FFF1F6] disabled:opacity-60 px-4 py-2 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_#18181b] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                >
                  {loadingMore ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Memuat...
                    </>
                  ) : (
                    `Muat Lebih Banyak (${wishes.length}/${meta.total})`
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>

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
