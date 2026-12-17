"use client";

import { motion } from "motion/react";
import { BookOpen, Heart } from "lucide-react";
import { WEDDING_DATA } from "../data";

interface MangaCoverGateProps {
  guestName: string;
  onOpen: () => void;
}

export default function MangaCoverGate({
  guestName,
  onOpen,
}: MangaCoverGateProps) {
  return (
    <div className="min-h-dvh w-full bg-[#18181b] manga-halftone-pink flex items-center justify-center p-3 sm:p-6 relative overflow-hidden">
      {/* Subtle pink glow backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(233,78,137,0.22),transparent_60%)] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[460px] manga-page-frame overflow-hidden bg-white"
      >
        {/* Top Script Banner (matching Page 1 PDF) */}
        <div className="bg-white px-4 pt-4 pb-2 text-center border-b-2 border-zinc-900 relative">
          <p className="font-script text-3xl sm:text-4xl text-[#C02669] leading-tight">
            {WEDDING_DATA.tagline}
          </p>
        </div>

        {/* Cover Illustration Frame */}
        <div className="relative bg-zinc-950 overflow-hidden">
          <img
            src={WEDDING_DATA.assets.coverSakura}
            alt="Azka & Yuditia Manga Cover"
            className="w-full h-[390px] sm:h-[440px] object-cover object-center"
          />

          {/* Left vertical couple lettering like PDF cover */}
          <div className="hidden sm:flex flex-col items-center justify-center absolute left-2.5 top-4 bottom-12 px-1.5 py-2 bg-white/85 border border-zinc-900 text-[11px] font-bold tracking-[0.22em] text-zinc-900 uppercase [writing-mode:vertical-rl]">
            AZKA &amp; YUDITIA
          </div>

          {/* Right vertical Japanese title */}
          <div className="absolute right-2.5 top-3 px-2 py-2.5 bg-white/90 border border-zinc-900 font-jp text-sm sm:text-base font-bold text-[#C02669] tracking-widest [writing-mode:vertical-rl] shadow-[2px_2px_0px_0px_#18181b]">
            {WEDDING_DATA.jpTitle}
          </div>

          {/* Bottom Volume Ribbon */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pt-8 pb-3 flex items-end justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border-2 border-[#E94E89] bg-white font-manga font-bold text-lg text-[#C02669]">
                1
              </span>
              <span className="font-manga text-white tracking-widest text-sm sm:text-base uppercase drop-shadow">
                {WEDDING_DATA.volumeTitle}
              </span>
            </div>
            <span className="text-[11px] font-bold text-pink-200 uppercase tracking-wider">
              27.12.2026
            </span>
          </div>
        </div>

        {/* Guest Greeting & Open CTA */}
        <div className="p-4 sm:p-5 bg-[#FFFDF9] manga-halftone border-t-2 border-zinc-900 space-y-4">
          <div className="bg-white border-2 border-zinc-900 p-3 flex items-center gap-3 shadow-[3px_3px_0px_0px_#18181b]">
            <img
              src={WEDDING_DATA.assets.chibiCouple}
              alt="Chibi Azka & Yuditia"
              className="w-14 h-14 object-cover border-2 border-zinc-900 shrink-0 bg-white"
            />
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#E94E89]">
                Kepada Yth.
              </div>
              <div className="font-bold text-sm sm:text-base text-zinc-900 leading-snug line-clamp-2">
                {guestName}
              </div>
              <div className="text-[11px] text-zinc-500">
                di Tempat • Tanpa mengurangi rasa hormat
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="w-full border-2 border-zinc-900 bg-[#E94E89] hover:bg-[#BE185D] text-white py-3.5 px-5 font-manga text-lg tracking-wider uppercase shadow-[4px_4px_0px_0px_#18181b] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            Buka Undangan
            <Heart className="w-4 h-4 fill-white" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
