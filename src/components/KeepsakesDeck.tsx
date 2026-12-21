"use client";

import { useState } from "react";
import { toPersianDigits } from "@/lib/format";
import type { Keepsake } from "@/lib/types";

interface KeepsakesDeckProps {
  keepsakes: Keepsake[];
}

function shuffleIndices(length: number, avoidFirstIndex?: number): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  if (
    avoidFirstIndex !== undefined &&
    indices.length > 1 &&
    indices[0] === avoidFirstIndex
  ) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }
  return indices;
}

export function KeepsakesDeck({ keepsakes }: KeepsakesDeckProps) {
  const [deckOrder, setDeckOrder] = useState<number[]>(() =>
    shuffleIndices(keepsakes.length)
  );
  const [cursor, setCursor] = useState(0);
  const [isPeeling, setIsPeeling] = useState(false);

  if (keepsakes.length === 0) return null;

  const currentItem = keepsakes[deckOrder[cursor]] ?? keepsakes[0];

  function handleDrawNext() {
    if (isPeeling || keepsakes.length <= 1) return;

    setIsPeeling(true);
    window.setTimeout(() => {
      if (cursor + 1 >= deckOrder.length) {
        const lastShownIndex = deckOrder[cursor];
        setDeckOrder(shuffleIndices(keepsakes.length, lastShownIndex));
        setCursor(0);
      } else {
        setCursor((prev) => prev + 1);
      }
      setIsPeeling(false);
    }, 240);
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="font-[family-name:var(--font-amiri)] text-base text-[#FAF3E6]">
          ۲۴ یادگاری برای ۲۴ سالگی
        </h2>
        <span className="text-xs text-[#F7EBD9]/75 tabular-nums">
          {toPersianDigits(cursor + 1)} از {toPersianDigits(keepsakes.length)}
        </span>
      </div>

      {/* Physical stack of postage-stamp cards held by metallic binder clip */}
      <div className="relative pt-6 pb-2">
        {/* Metallic black/silver binder clip at top center */}
        <svg
          aria-hidden="true"
          viewBox="0 0 64 46"
          className="absolute -top-0.5 left-1/2 -translate-x-1/2 z-30 w-14 h-10 drop-shadow-[0_6px_8px_rgba(20,2,4,0.5)] pointer-events-none"
        >
          {/* Silver wire handles */}
          <path
            d="M22 22 C19 8 24 2 32 2 C40 2 45 8 42 22"
            fill="none"
            stroke="#D6D3CE"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M25 22 C23 11 26 6 32 6 C38 6 41 11 39 22"
            fill="none"
            stroke="#9E9B95"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Black/gunmetal binder body */}
          <path
            d="M14 20 L50 20 L54 38 C54 40 52 42 50 42 L14 42 C12 42 10 40 10 38 Z"
            fill="#241D1D"
          />
          <rect x="12" y="36" width="40" height="4" rx="2" fill="#3D3434" />
          <line
            x1="17"
            y1="23"
            x2="47"
            y2="23"
            stroke="#594E4E"
            strokeWidth="1"
          />
        </svg>

        {/* Back stacked stamp cards */}
        <div
          aria-hidden="true"
          className="absolute inset-x-3 top-7 bottom-1 bg-[#EFE3CF] postage-stamp-card rotate-[2.2deg] shadow-[0_14px_30px_-10px_rgba(20,2,4,0.55)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-1.5 top-6.5 bottom-1.5 bg-[#F5ECDC] postage-stamp-card -rotate-[1.6deg] shadow-[0_12px_26px_-10px_rgba(20,2,4,0.45)]"
        />

        {/* Active top postage-stamp card */}
        <div
          className={`relative z-20 bg-[#FFFBF2] cream-paper-grain postage-stamp-card px-7 pt-9 pb-7 min-h-[168px] flex flex-col justify-between shadow-[0_18px_36px_-12px_rgba(20,2,4,0.6)] transition-all duration-250 ease-out ${
            isPeeling
              ? "opacity-0 -translate-x-5 -translate-y-1 -rotate-3"
              : "opacity-100 translate-x-0 translate-y-0 rotate-0"
          }`}
        >
          {/* Inner postage frame hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 border border-[#7A1420]/15"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-block text-[11px] font-medium text-[#7A1420] bg-[#7A1420]/8 border border-[#7A1420]/20 rounded-xs px-2.5 py-0.5">
                {currentItem.tag}
              </span>
              <span
                dir="ltr"
                className="font-[family-name:var(--font-cormorant)] italic text-[11px] text-[#8E6E6A]"
              >
                No. {toPersianDigits(currentItem.id)}
              </span>
            </div>

            <p className="text-[15px] leading-8 font-normal text-[#351D1B]">
              {currentItem.text}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDrawNext}
        className="w-full rounded-sm bg-[#FAF3E6]/12 hover:bg-[#FAF3E6]/20 active:scale-[0.99] border border-[#FAF3E6]/30 text-[#FAF3E6] text-xs font-medium tracking-wide py-3 transition-all duration-200 cursor-pointer"
      >
        یه یادگاری دیگه بکش
      </button>
    </section>
  );
}
