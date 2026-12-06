export default function WeddingNotFound() {
  return (
    <div className="min-h-dvh bg-[#FFFDF9] manga-halftone flex items-center justify-center p-4">
      <div className="manga-page-frame max-w-md w-full p-6 sm:p-8 text-center space-y-4 bg-white">
        <span className="manga-chapter-tag text-xs">
          <span>ERROR 404</span>
        </span>
        <h1 className="font-manga italic text-3xl sm:text-4xl uppercase text-zinc-900">
          UNDANGAN TIDAK DITEMUKAN
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
          Maaf, tautan undangan ini bersifat khusus dan hanya dapat dibuka oleh
          tamu yang namanya terdaftar pada daftar undangan.
        </p>
        <div className="pt-2 text-[11px] font-bold tracking-[0.2em] text-[#E94E89] uppercase">
          — AZKA &amp; YUDITIA —
        </div>
      </div>
    </div>
  );
}
