"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Disc3,
  ExternalLink,
  Flower2,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { WEDDING_DATA } from "../data";
import type { GuestSide } from "../guests";
import MangaCoverGate from "./MangaCoverGate";
import SakuraRain from "./SakuraRain";
import CountdownCalendar from "./CountdownCalendar";
import RsvpGuestbook from "./RsvpGuestbook";

const VenueRouteMap = dynamic(() => import("./VenueRouteMap"), {
  ssr: false,
  loading: () => (
    <div className="manga-panel h-[310px] bg-zinc-100 flex items-center justify-center text-xs font-bold text-zinc-500">
      Memuat peta interaktif...
    </div>
  ),
});

interface WeddingInvitationProps {
  guestName: string;
  guestSide?: GuestSide;
  maxGuests?: number;
}

const CHAPTERS = [
  { id: "prologue", shortLabel: "Prologue", pageLabel: "01" },
  { id: "characters", shortLabel: "Couple", pageLabel: "02" },
  { id: "schedule", shortLabel: "Acara", pageLabel: "03" },
  { id: "venue", shortLabel: "Lokasi", pageLabel: "04" },
  { id: "wishes", shortLabel: "Ucapan", pageLabel: "05" },
] as const;

const pageVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 40 : -40,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -40 : 40,
    scale: 0.985,
  }),
};

export default function WeddingInvitation({
  guestName,
  guestSide = "azka",
  maxGuests = 2,
}: WeddingInvitationProps) {
  const activeBgm = WEDDING_DATA.bgmTracks[guestSide];
  const [isOpen, setIsOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [sakuraOn, setSakuraOn] = useState(true);
  const [isBgmPlaying, setIsBgmPlaying] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const goToPage = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= CHAPTERS.length || nextIndex === pageIndex) {
        return;
      }
      setDirection(nextIndex > pageIndex ? 1 : -1);
      setPageIndex(nextIndex);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [pageIndex]
  );

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setPageIndex(0);
    setDirection(1);

    // Trigger BGM synchronously inside click gesture for iOS/mobile compatibility
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.7;
      audio
        .play()
        .then(() => {
          setIsBgmPlaying(true);
        })
        .catch(() => {
          setIsBgmPlaying(false);
        });
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        goToPage(pageIndex + 1);
      } else if (e.key === "ArrowLeft") {
        goToPage(pageIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, pageIndex, goToPage]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      touchStartRef.current = null;
      return;
    }
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        goToPage(pageIndex + 1);
      } else {
        goToPage(pageIndex - 1);
      }
    }
  };

  const toggleBgm = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsBgmPlaying(true))
        .catch(() => setIsBgmPlaying(false));
    } else {
      audio.pause();
      setIsBgmPlaying(false);
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${WEDDING_DATA.venue.name}, ${WEDDING_DATA.venue.address}`
      );
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const currentChapter = CHAPTERS[pageIndex];
  const progressPercent = ((pageIndex + 1) / CHAPTERS.length) * 100;

  return (
    <>
      {/* Persistent BGM player mounted across cover & all chapters */}
      <audio
        ref={audioRef}
        src={activeBgm.src}
        loop
        preload="auto"
        onPlay={() => setIsBgmPlaying(true)}
        onPause={() => setIsBgmPlaying(false)}
      />

      {!isOpen ? (
        <MangaCoverGate guestName={guestName} onOpen={handleOpenInvitation} />
      ) : (
        <div
          className="min-h-dvh bg-[#FFFDF9] manga-halftone pb-28 relative flex flex-col"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
      <SakuraRain enabled={sakuraOn} />

      {/* Top Manga Volume Header Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-zinc-900">
        <div className="max-w-3xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              title="Kembali ke Cover"
              className="inline-flex items-center justify-center w-8 h-8 bg-[#E94E89] hover:bg-[#BE185D] text-white border-2 border-zinc-900 font-manga text-sm shrink-0 cursor-pointer transition-colors"
            >
              V1
            </button>
            <div className="min-w-0">
              <div className="font-manga italic text-sm sm:text-base uppercase tracking-wider truncate">
                Azka &amp; Yuditia — Vol. 1
              </div>
              <div className="text-[10px] font-semibold text-zinc-500 truncate">
                Hal. {currentChapter.pageLabel} / 0{CHAPTERS.length} •{" "}
                {currentChapter.shortLabel} (Swipe / Tap)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              title="Lihat Cover"
              className="border-2 border-zinc-900 bg-white hover:bg-[#FFF1F6] px-2 py-1.5 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-zinc-800" />
              <span className="hidden sm:inline">Cover</span>
            </button>

            <button
              type="button"
              onClick={() => setSakuraOn((prev) => !prev)}
              title={sakuraOn ? "Matikan efek sakura" : "Nyalakan efek sakura"}
              className={`border-2 border-zinc-900 px-2 py-1.5 text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                sakuraOn
                  ? "bg-[#FFF1F6] text-[#BE185D]"
                  : "bg-white text-zinc-600"
              }`}
            >
              <Flower2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sakura</span>
            </button>

            <button
              type="button"
              onClick={toggleBgm}
              title={
                isBgmPlaying
                  ? `Jeda lagu (${activeBgm.title})`
                  : `Putar lagu (${activeBgm.title})`
              }
              className={`border-2 border-zinc-900 px-2 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                isBgmPlaying
                  ? "bg-[#E94E89] text-white"
                  : "bg-white text-zinc-700 hover:bg-[#FFF1F6]"
              }`}
            >
              <Disc3
                className={`w-3.5 h-3.5 shrink-0 ${
                  isBgmPlaying ? "animate-spin" : ""
                }`}
              />
              <span className="hidden sm:inline max-w-[100px] truncate">
                {isBgmPlaying ? activeBgm.shortLabel : "Music"}
              </span>
            </button>
          </div>
        </div>

        {/* Manga Reading Progress Bar */}
        <div className="h-1 w-full bg-zinc-200">
          <div
            className="h-full bg-[#E94E89] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Active Manga Page Area */}
      <main className="max-w-3xl w-full mx-auto px-3 sm:px-5 pt-5 sm:pt-7 flex-1 relative z-10">
        <AnimatePresence mode="wait" custom={direction}>
          {pageIndex === 0 && (
            <motion.section
              key="prologue"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="manga-page-frame p-4 sm:p-7 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-zinc-200">
                <div className="space-y-1">
                  <span className="manga-chapter-tag text-xs">
                    <span>PROLOGUE</span>
                  </span>
                  <h2 className="font-manga italic text-3xl sm:text-4xl uppercase tracking-tight text-zinc-900">
                    THE PROLOGUE
                  </h2>
                </div>
                <span className="font-jp text-sm sm:text-base font-bold text-[#BE185D] border-2 border-zinc-900 bg-[#FFF1F6] px-3 py-1 shadow-[2px_2px_0px_0px_#18181b]">
                  {WEDDING_DATA.jpTitle}
                </span>
              </div>

              {/* Bismillah */}
              <div className="text-center space-y-2 pt-1">
                <p
                  dir="rtl"
                  className="font-arabic text-3xl sm:text-4xl text-zinc-900 leading-relaxed"
                >
                  {WEDDING_DATA.bismillahArabic}
                </p>
                <p className="text-xs sm:text-sm text-zinc-600 font-medium">
                  “{WEDDING_DATA.bismillahMeaning}”
                </p>
              </div>

              {/* QS. Ar-Rum: 21 Box */}
              <div className="border-2 border-zinc-900 bg-[#FFFDF9] p-4 sm:p-6 text-center space-y-3 shadow-[4px_4px_0px_0px_#18181b]">
                <p
                  dir="rtl"
                  className="font-arabic text-xl sm:text-2xl text-zinc-900 leading-loose"
                >
                  {WEDDING_DATA.verseArabic}
                </p>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed max-w-xl mx-auto">
                  {WEDDING_DATA.verseTranslation}
                </p>
                <div className="font-manga italic text-sm tracking-widest text-[#BE185D] uppercase">
                  {WEDDING_DATA.verseSource}
                </div>
              </div>

              <PageTurnFooter
                pageIndex={pageIndex}
                totalPages={CHAPTERS.length}
                prevLabel="Cover"
                nextLabel="Ch. 01: Couple"
                onPrev={() => setIsOpen(false)}
                onNext={() => goToPage(1)}
              />
            </motion.section>
          )}

          {pageIndex === 1 && (
            <motion.section
              key="characters"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="manga-page-frame p-4 sm:p-7 space-y-6"
            >
              <div className="space-y-1.5">
                <span className="manga-chapter-tag text-xs">
                  <span>CHAPTER 01</span>
                </span>
                <h2 className="font-manga italic text-3xl sm:text-4xl uppercase tracking-tight text-zinc-900">
                  THE MAIN CHARACTERS
                </h2>
              </div>

              {/* Couple Full Illustration Panel */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-5 manga-panel overflow-hidden bg-white">
                  <img
                    src={WEDDING_DATA.assets.standingCouple}
                    alt="Yuditia & Azka"
                    className="w-full h-72 sm:h-80 object-cover object-top"
                  />
                </div>

                <div className="md:col-span-7 space-y-4">
                  {/* Groom Card */}
                  <div className="manga-panel p-4 bg-[#FFFDF9]">
                    <span className="manga-chapter-tag text-[11px] mb-2">
                      <span>{WEDDING_DATA.groom.role}</span>
                    </span>
                    <h3 className="font-manga italic text-2xl sm:text-3xl text-zinc-900 uppercase">
                      {WEDDING_DATA.groom.fullName}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                      {WEDDING_DATA.groom.childOrder}
                    </p>
                    <p className="text-sm font-semibold text-zinc-900">
                      {WEDDING_DATA.groom.father} &amp; {WEDDING_DATA.groom.mother}
                    </p>
                  </div>

                  {/* Bride Card */}
                  <div className="manga-panel p-4 bg-[#FFF1F6]">
                    <span className="manga-chapter-tag text-[11px] mb-2">
                      <span>{WEDDING_DATA.bride.role}</span>
                    </span>
                    <h3 className="font-manga italic text-2xl sm:text-3xl text-zinc-900 uppercase">
                      {WEDDING_DATA.bride.fullName}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                      {WEDDING_DATA.bride.childOrder}
                    </p>
                    <p className="text-sm font-semibold text-zinc-900">
                      {WEDDING_DATA.bride.father} &amp; {WEDDING_DATA.bride.mother}
                    </p>
                  </div>
                </div>
              </div>

              {/* Heart Frame Banner + Kepada Yth */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                <div className="sm:col-span-5 manga-panel overflow-hidden bg-white">
                  <img
                    src={WEDDING_DATA.assets.heartFrame}
                    alt="Azka framing Yuditia with heart hands"
                    className="w-full h-44 sm:h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 manga-panel p-4 bg-white flex flex-col justify-center">
                  <span className="manga-chapter-tag text-[11px] w-fit mb-2">
                    <span>KEPADA YTH.</span>
                  </span>
                  <p className="text-xs font-semibold text-zinc-500">
                    Bapak/Ibu/Saudara/i:
                  </p>
                  <div className="mt-1 pb-2 border-b-2 border-dotted border-zinc-400 font-bold text-base sm:text-lg text-zinc-900">
                    {guestName}
                  </div>
                  <p className="mt-2 text-xs text-zinc-500">di Tempat</p>
                </div>
              </div>

              <PageTurnFooter
                pageIndex={pageIndex}
                totalPages={CHAPTERS.length}
                prevLabel="Prologue"
                nextLabel="Ch. 02: Acara"
                onPrev={() => goToPage(0)}
                onNext={() => goToPage(2)}
              />
            </motion.section>
          )}

          {pageIndex === 2 && (
            <motion.section
              key="schedule"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="manga-page-frame p-4 sm:p-7 space-y-6"
            >
              <div className="space-y-1.5">
                <span className="manga-chapter-tag text-xs">
                  <span>CHAPTER 02</span>
                </span>
                <h2 className="font-manga italic text-3xl sm:text-4xl uppercase tracking-tight text-zinc-900">
                  THE DAY WE SAY YES
                </h2>
              </div>

              <div className="text-center space-y-2 py-1">
                <p className="text-xs sm:text-sm text-zinc-700 max-w-xl mx-auto">
                  Atas izin dan rahmat Allah SWT, kami bermaksud
                  menyelenggarakan pernikahan putra-putri kami:
                </p>
                <div className="font-manga italic text-2xl sm:text-3xl text-zinc-900 uppercase">
                  {WEDDING_DATA.bride.fullName}{" "}
                  <span className="text-[#E94E89]">&amp;</span>{" "}
                  {WEDDING_DATA.groom.fullName}
                </div>
              </div>

              {/* Walking Chibi Journey Banner */}
              <div className="manga-panel bg-white p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden">
                <div className="flex items-center gap-4">
                  <div className="shrink-0 p-1.5 bg-[#FFF1F6] border-2 border-zinc-900 shadow-[3px_3px_0px_0px_#18181b]">
                    <img
                      src={WEDDING_DATA.assets.chibiWalk}
                      alt="Chibi Azka & Yuditia walking hand in hand"
                      className="w-24 h-24 sm:w-28 sm:h-28 object-cover chibi-walk-bob bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="manga-sfx text-base sm:text-lg inline-block -rotate-2">
                      TAP TAP~ ♡
                    </span>
                    <div className="manga-speech-bubble px-3 py-2 text-xs sm:text-sm font-semibold text-zinc-800">
                      “Step by step, walking hand in hand toward our forever!”
                    </div>
                  </div>
                </div>

                <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between gap-1 border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-zinc-300 pt-3 sm:pt-0 sm:pl-5 text-right shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E94E89]">
                    Destination
                  </span>
                  <span className="font-manga italic text-lg text-zinc-900 uppercase">
                    27 DES 2026
                  </span>
                  <span className="text-xs font-medium text-zinc-600">
                    Gedung Ardya Loka
                  </span>
                </div>
              </div>

              <CountdownCalendar />

              <PageTurnFooter
                pageIndex={pageIndex}
                totalPages={CHAPTERS.length}
                prevLabel="Ch. 01: Couple"
                nextLabel="Ch. 03: Lokasi"
                onPrev={() => goToPage(1)}
                onNext={() => goToPage(3)}
              />
            </motion.section>
          )}

          {pageIndex === 3 && (
            <motion.section
              key="venue"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="manga-page-frame p-4 sm:p-7 space-y-7"
            >
              <div className="space-y-1.5">
                <span className="manga-chapter-tag text-xs">
                  <span>CHAPTER 03</span>
                </span>
                <h2 className="font-manga italic text-3xl sm:text-4xl uppercase tracking-tight text-zinc-900">
                  SAVE THE DATE!
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                {/* Interactive Route Map */}
                <div className="md:col-span-7">
                  <VenueRouteMap />
                </div>

                {/* Venue & Address */}
                <div className="md:col-span-5 flex flex-col justify-between gap-4">
                  <div className="manga-panel p-4 bg-[#FFF1F6] space-y-3">
                    <div>
                      <span className="manga-chapter-tag text-[11px] mb-1.5">
                        <span>TEMPAT</span>
                      </span>
                      <h3 className="font-manga italic text-2xl uppercase text-zinc-900">
                        {WEDDING_DATA.venue.name}
                      </h3>
                    </div>

                    <div>
                      <span className="manga-chapter-tag text-[11px] mb-1.5">
                        <span>ALAMAT</span>
                      </span>
                      <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-medium">
                        {WEDDING_DATA.venue.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <a
                      href={WEDDING_DATA.venue.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full border-2 border-zinc-900 bg-[#E94E89] hover:bg-[#BE185D] text-white py-2.5 px-4 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_#18181b] active:translate-y-0.5 active:shadow-none transition-all inline-flex items-center justify-center gap-2"
                    >
                      <MapPin className="w-4 h-4" />
                      Buka di Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="w-full border-2 border-zinc-900 bg-white hover:bg-[#FFF1F6] text-zinc-900 py-2.5 px-4 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_#18181b] active:translate-y-0.5 active:shadow-none transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          Alamat Tersalin!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Salin Alamat
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <PageTurnFooter
                pageIndex={pageIndex}
                totalPages={CHAPTERS.length}
                prevLabel="Ch. 02: Acara"
                nextLabel="Final: Ucapan"
                onPrev={() => goToPage(2)}
                onNext={() => goToPage(4)}
              />
            </motion.section>
          )}

          {pageIndex === 4 && (
            <motion.section
              key="wishes"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="manga-page-frame p-4 sm:p-7 space-y-7"
            >
              <div className="space-y-1.5">
                <span className="manga-chapter-tag text-xs">
                  <span>FINAL CHAPTER</span>
                </span>
                <h2 className="font-manga italic text-3xl sm:text-4xl uppercase tracking-tight text-zinc-900">
                  YOUR PRAYERS MEAN EVERYTHING
                </h2>
              </div>

              {/* Hug Illustration + Closing Prayers */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-5 manga-panel overflow-hidden bg-white relative">
                  <img
                    src={WEDDING_DATA.assets.hugHearts}
                    alt="Azka & Yuditia Forever Embrace"
                    className="w-full h-72 object-cover"
                  />
                  <span className="manga-sfx absolute top-3 right-3 text-xl rotate-6">
                    KYAA~!
                  </span>
                </div>

                <div className="md:col-span-7 space-y-4">
                  {WEDDING_DATA.closingPrayers.map((prayer, i) => (
                    <div
                      key={i}
                      className="manga-panel p-4 bg-white text-xs sm:text-sm text-zinc-800 leading-relaxed"
                    >
                      {prayer}
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive RSVP & Guestbook */}
              <RsvpGuestbook
                initialGuestName={guestName}
                maxGuests={maxGuests}
              />

              {/* Family Signatures */}
              <div className="border-t-2 border-b-2 border-zinc-900 py-6 text-center space-y-4 bg-[#FFFDF9] px-3">
                <p className="text-sm font-semibold text-zinc-800">
                  {WEDDING_DATA.salamClosing}
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Hormat kami,
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                  {WEDDING_DATA.families.map((fam) => (
                    <div key={fam.names} className="space-y-0.5">
                      <div className="text-xs text-zinc-500">{fam.label}</div>
                      <div className="font-bold text-sm text-zinc-900">
                        {fam.names}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 font-manga italic text-3xl uppercase tracking-wide text-zinc-900">
                  AZKA <span className="text-[#E94E89]">&amp;</span> YUDITIA
                </div>
              </div>

              {/* Chibi Omake End Card */}
              <div className="flex flex-col items-center text-center gap-3 pt-1">
                <img
                  src={WEDDING_DATA.assets.chibiCouple}
                  alt="Chibi Azka & Yuditia Thank You"
                  className="w-32 h-32 object-cover border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b] bg-white"
                />
                <p className="font-manga italic text-sm tracking-widest uppercase text-zinc-500">
                  — FIN • {WEDDING_DATA.volumeTitle} —
                </p>
              </div>

              <PageTurnFooter
                pageIndex={pageIndex}
                totalPages={CHAPTERS.length}
                prevLabel="Ch. 03: Lokasi"
                nextLabel="Baca Lagi"
                isLastPage
                onPrev={() => goToPage(3)}
                onNext={() => goToPage(0)}
              />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Sticky Chapter Tabs */}
      <nav
        aria-label="Navigasi Bab Undangan"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md bg-white/95 backdrop-blur border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b] p-1.5 flex items-center justify-between gap-1 text-[11px] font-bold uppercase"
      >
        {CHAPTERS.map((ch, idx) => {
          const active = idx === pageIndex;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goToPage(idx)}
              className={`flex-1 py-1.5 px-1.5 transition-all cursor-pointer truncate ${
                active
                  ? "bg-[#E94E89] text-white border border-zinc-900 shadow-[2px_2px_0px_0px_#18181b]"
                  : "text-zinc-700 hover:bg-[#FFF1F6] hover:text-[#E94E89]"
              }`}
            >
              {ch.shortLabel}
            </button>
          );
        })}
      </nav>
    </div>
      )}
    </>
  );
}

interface PageTurnFooterProps {
  pageIndex: number;
  totalPages: number;
  prevLabel: string;
  nextLabel: string;
  isLastPage?: boolean;
  onPrev: () => void;
  onNext: () => void;
}

function PageTurnFooter({
  pageIndex,
  totalPages,
  prevLabel,
  nextLabel,
  isLastPage = false,
  onPrev,
  onNext,
}: PageTurnFooterProps) {
  return (
    <div className="pt-4 border-t-2 border-zinc-200 flex items-center justify-between gap-2">
      <button
        type="button"
        onClick={onPrev}
        className="inline-flex items-center gap-1.5 border-2 border-zinc-900 bg-white hover:bg-[#FFF1F6] px-3 py-2 text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#18181b] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="hidden xs:inline sm:inline">{prevLabel}</span>
      </button>

      <span className="text-[11px] font-bold tracking-[0.25em] text-zinc-400">
        — 0{pageIndex + 1} / 0{totalPages} —
      </span>

      <button
        type="button"
        onClick={onNext}
        className="inline-flex items-center gap-1.5 border-2 border-zinc-900 bg-[#E94E89] hover:bg-[#BE185D] text-white px-3.5 py-2 text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_#18181b] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
      >
        <span>{nextLabel}</span>
        {isLastPage ? (
          <RotateCcw className="w-3.5 h-3.5" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
