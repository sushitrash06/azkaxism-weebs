"use client";

import { useEffect, useState } from "react";
import { CalendarPlus, Clock } from "lucide-react";
import { WEDDING_DATA } from "../data";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

// December 2026 starts on Tuesday (index 2 in M S S R K J S where M = Minggu / Sunday)
const DEC_2026_CELLS: (number | null)[] = [
  null,
  null,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  null,
  null,
];

const WEEK_HEADERS = ["M", "S", "S", "R", "K", "J", "S"];

export default function CountdownCalendar() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(WEDDING_DATA.targetDateIso)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(WEDDING_DATA.targetDateIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const googleCalendarUrl = (() => {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: "Pernikahan Azka & Yuditia",
      dates: "20261227T010000Z/20261227T060000Z", // 08:00-13:00 WIB (UTC+7)
      details:
        "Akad Nikah: 08.00 - 09.00 WIB | Resepsi: 11.00 - 13.00 WIB. Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kehormatan bagi kami.",
      location: `${WEDDING_DATA.venue.name}, ${WEDDING_DATA.venue.address}`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  })();

  return (
    <div className="space-y-6">
      {/* Live Countdown */}
      <div className="manga-panel bg-[#FFF1F6] p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#BE185D]">
            <Clock className="w-3.5 h-3.5" />
            {timeLeft.isPast ? "Hari Bahagia Telah Tiba" : "Menuju Hari Bahagia"}
          </span>
          <span className="manga-sfx text-lg sm:text-xl -rotate-3">
            DOKI DOKI!
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {[
            { label: "Hari", value: timeLeft.days },
            { label: "Jam", value: timeLeft.hours },
            { label: "Menit", value: timeLeft.minutes },
            { label: "Detik", value: timeLeft.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="border-2 border-zinc-900 bg-white py-2.5 px-1 text-center shadow-[3px_3px_0px_0px_#18181b]"
            >
              <div className="font-manga text-2xl sm:text-4xl font-bold text-zinc-900 leading-none">
                {String(item.value).padStart(2, "0")}
              </div>
              <div className="mt-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#E94E89]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar + Schedule Grid (mirroring PDF Page 3) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* December 2026 Calendar */}
        <div className="md:col-span-5 manga-panel p-4 flex flex-col justify-between bg-white">
          <div>
            <div className="bg-zinc-900 text-white text-center py-1.5 font-manga text-lg tracking-wider uppercase">
              DESEMBER 2026
            </div>
            <div className="grid grid-cols-7 border-x-2 border-b-2 border-zinc-900 text-center text-xs">
              {WEEK_HEADERS.map((day, idx) => (
                <div
                  key={idx}
                  className={`py-1.5 font-bold border-b-2 border-zinc-900 ${
                    idx === 0 ? "text-[#E94E89]" : "text-zinc-800"
                  }`}
                >
                  {day}
                </div>
              ))}
              {DEC_2026_CELLS.map((day, idx) => {
                const isWeddingDay = day === 27;
                return (
                  <div
                    key={idx}
                    className={`py-1.5 font-semibold border-t border-zinc-200 flex items-center justify-center ${
                      isWeddingDay
                        ? "bg-[#E94E89] text-white font-bold ring-2 ring-zinc-900 ring-inset"
                        : day
                          ? idx % 7 === 0
                            ? "text-[#BE185D]"
                            : "text-zinc-800"
                          : "bg-zinc-50/60"
                    }`}
                  >
                    {day ?? ""}
                  </div>
                );
              })}
            </div>
          </div>
          <p className="mt-3 text-center font-manga italic text-base tracking-wide text-zinc-900 uppercase">
            {WEDDING_DATA.dateDisplay}
          </p>
        </div>

        {/* Akad & Resepsi Cards */}
        <div className="md:col-span-7 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {WEDDING_DATA.events.map((ev) => (
              <div
                key={ev.title}
                className="manga-panel p-4 bg-white hover:-translate-y-0.5 transition-transform"
              >
                <span className="manga-chapter-tag text-xs mb-2">
                  <span>{ev.title}</span>
                </span>
                <div className="font-manga italic text-2xl sm:text-3xl font-bold text-zinc-900 tracking-wide">
                  {ev.time}
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 mt-1 font-medium">
                  {ev.note}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <p className="text-xs sm:text-sm text-zinc-700 font-medium">
              {WEDDING_DATA.sameDayNote}
            </p>
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-zinc-900 bg-[#E94E89] text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_#18181b] hover:bg-[#BE185D] active:translate-y-0.5 active:shadow-none transition-all shrink-0"
            >
              <CalendarPlus className="w-4 h-4" />
              Simpan Tanggal
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
