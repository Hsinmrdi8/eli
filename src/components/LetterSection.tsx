import type { DecryptedPhotos } from "@/lib/types";

interface LetterSectionProps {
  title: string;
  paragraphs: string[];
  signature: string;
  toName?: string;
  fromName?: string;
  heroPhotoCaption?: string;
  mini1Caption?: string;
  mini2Caption?: string;
  photos: DecryptedPhotos;
}

function PhotoPlaceholder({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full h-full bg-[#FAF3E6] border border-dashed border-[#7A1420]/28 flex flex-col items-center justify-center gap-1 ${
        compact ? "p-2" : "p-3"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`${
          compact ? "w-4 h-4" : "w-5 h-5"
        } fill-[#7A1420]/35`}
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </div>
  );
}

export function LetterSection({
  title,
  paragraphs,
  signature,
  toName,
  fromName,
  heroPhotoCaption,
  mini1Caption,
  mini2Caption,
  photos,
}: LetterSectionProps) {
  return (
    <section className="relative pt-2 pb-2">
      {/* Second slightly rotated shadow paper sheet underneath */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#EFE4D1] rounded-xs rotate-[1.4deg] shadow-[0_22px_50px_-14px_rgba(25,2,5,0.65)]"
      />

      {/* Main scalloped cream stationery sheet */}
      <article className="relative bg-[#FFFBF2] cream-paper-grain postage-stamp-card px-6 py-8 shadow-[0_14px_35px_-12px_rgba(35,5,9,0.45)] text-[#351D1B]">
        {/* Inner thin crimson stationery border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#7A1420]/15"
        />

        <div className="relative z-10">
          {/* Top stationery header */}
          <div className="flex items-center justify-between border-b border-[#7A1420]/15 pb-3 mb-5">
            <span
              dir="ltr"
              className="font-[family-name:var(--font-cormorant)] tracking-[0.26em] text-[11px] font-semibold text-[#7A1420] uppercase"
            >
              A Love Letter
            </span>
            <span className="text-[11px] text-[#8E6E6A]">
              ۲۲ دسامبر ۲۰۲۶
            </span>
          </div>

          {/* Vintage fill-in lines + tilted Polaroid hero photo */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex-1 min-w-0 space-y-3 pt-1">
              <div className="border-b border-[#7A1420]/20 pb-1.5 flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-amiri)] text-sm text-[#7A1420] shrink-0">
                  برای:
                </span>
                <span className="font-[family-name:var(--font-amiri)] text-base text-[#351D1B] truncate">
                  {toName || "عزیزِ دلم"}
                </span>
              </div>

              <div className="border-b border-[#7A1420]/20 pb-1.5 flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-amiri)] text-sm text-[#7A1420] shrink-0">
                  از طرف:
                </span>
                <span className="font-[family-name:var(--font-amiri)] text-base text-[#351D1B] truncate">
                  {fromName || "همیشگیِ تو"}
                </span>
              </div>
            </div>

            {/* Tilted Hero Polaroid */}
            <div className="relative shrink-0 w-28 bg-[#FFFDF9] p-1.5 pb-4 border border-[#E5D7C3] shadow-[0_8px_20px_-8px_rgba(53,29,27,0.3)] rotate-[3deg]">
              {/* Tiny SVG red heart sticker at top corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="absolute -top-2.5 -right-2 w-5 h-5 fill-[#9E1420] drop-shadow-[0_2px_3px_rgba(53,29,27,0.3)] rotate-12"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>

              <div className="w-full aspect-square overflow-hidden bg-[#FAF3E6]">
                {photos.hero ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photos.hero}
                    alt={heroPhotoCaption || "عکس یادگاری"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <PhotoPlaceholder />
                )}
              </div>

              {heroPhotoCaption && (
                <p
                  dir="ltr"
                  className="mt-1.5 text-center font-[family-name:var(--font-alex-brush)] text-sm text-[#7A1420] leading-none"
                >
                  {heroPhotoCaption}
                </p>
              )}
            </div>
          </div>

          {/* Ruled writing area */}
          <div className="letter-ruled-lines pb-2">
            <h1 className="font-[family-name:var(--font-amiri)] text-xl font-bold text-[#7A1420] leading-8 mb-4">
              {title}
            </h1>

            <div className="space-y-4 text-[15px] text-[#351D1B] font-normal leading-8">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Signature + hand-drawn heart */}
          <div className="mt-6 flex items-center justify-end gap-2">
            <p className="font-[family-name:var(--font-amiri)] italic text-base text-[#7A1420]">
              {signature}
            </p>
            <svg
              aria-hidden="true"
              viewBox="0 0 28 24"
              className="w-5 h-5 stroke-[#9E1420] fill-none"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 21 C8 16 3 12 3 7.5 C3 4.8 5.2 3 7.8 3 C9.9 3 12 4.3 14 6.5 C16 4.3 18.1 3 20.2 3 C22.8 3 25 4.8 25 7.5 C25 12 20 16 14 21 Z" />
            </svg>
          </div>

          {/* Bottom scrapbook row: vintage postal stamp + two mini Polaroids */}
          <div className="mt-7 pt-5 border-t border-[#7A1420]/15 flex items-end justify-between gap-3">
            {/* Two small tilted Polaroid / stamp photos */}
            <div className="flex items-end gap-3">
              {/* Mini 1 with tiny red ribbon bow */}
              <div className="relative w-18 bg-[#FFFDF9] p-1 pb-3 border border-[#E5D7C3] shadow-[0_6px_14px_-6px_rgba(53,29,27,0.28)] -rotate-[4deg]">
                {/* Tiny SVG red ribbon bow */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 20"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-6 h-4 fill-[#9E1420] drop-shadow-[0_1px_2px_rgba(53,29,27,0.25)]"
                >
                  <path d="M16 9 C11 3 4 2 3 7 C2 11 9 13 15 10 Z" />
                  <path d="M16 9 C21 3 28 2 29 7 C30 11 23 13 17 10 Z" />
                  <circle cx="16" cy="9.5" r="2.3" fill="#7A1420" />
                  <path d="M14.5 11 L11 18 L14 16.5 Z" />
                  <path d="M17.5 11 L21 18 L18 16.5 Z" />
                </svg>

                <div className="w-full aspect-square overflow-hidden bg-[#FAF3E6]">
                  {photos.mini1 ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photos.mini1}
                      alt={mini1Caption || "من"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <PhotoPlaceholder compact />
                  )}
                </div>
                {mini1Caption && (
                  <p className="mt-1 text-center font-[family-name:var(--font-amiri)] text-[11px] text-[#8E6E6A] leading-none">
                    {mini1Caption}
                  </p>
                )}
              </div>

              {/* Mini 2 */}
              <div className="relative w-18 bg-[#FFFDF9] p-1 pb-3 border border-[#E5D7C3] shadow-[0_6px_14px_-6px_rgba(53,29,27,0.28)] rotate-[3.5deg]">
                <div className="w-full aspect-square overflow-hidden bg-[#FAF3E6]">
                  {photos.mini2 ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photos.mini2}
                      alt={mini2Caption || "تو"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <PhotoPlaceholder compact />
                  )}
                </div>
                {mini2Caption && (
                  <p className="mt-1 text-center font-[family-name:var(--font-amiri)] text-[11px] text-[#8E6E6A] leading-none">
                    {mini2Caption}
                  </p>
                )}
              </div>
            </div>

            {/* Tilted circular vintage red postal stamp */}
            <div className="shrink-0 w-20 h-20 rounded-full border-[1.5px] border-dashed border-[#9E1420]/45 flex items-center justify-center p-1 -rotate-12 opacity-85 select-none">
              <div className="w-full h-full rounded-full border border-[#9E1420]/35 flex flex-col items-center justify-center text-center px-1">
                <span className="text-[8px] font-medium text-[#9E1420] leading-tight">
                  ساخته شده با عشق
                </span>
                <span className="w-6 h-px bg-[#9E1420]/30 my-0.5" />
                <span className="text-[8px] text-[#9E1420]/85 leading-tight">
                  ۲۲ دسامبر
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
