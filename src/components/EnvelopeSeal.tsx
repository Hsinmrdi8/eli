"use client";

import { useState } from "react";
import { WaxSeal } from "./WaxSeal";

interface EnvelopeSealProps {
  onOpen: () => void;
  embedded?: boolean;
}

export function EnvelopeSeal({ onOpen, embedded = false }: EnvelopeSealProps) {
  const [phase, setPhase] = useState<"idle" | "opening" | "fading">("idle");

  function handleOpen() {
    if (phase !== "idle") return;
    setPhase("opening");
    window.setTimeout(() => {
      setPhase("fading");
    }, 680);
    window.setTimeout(() => {
      onOpen();
    }, 920);
  }

  const isOpening = phase !== "idle";

  return (
    <div
      className={
        embedded
          ? "flex flex-col items-center justify-center pt-4 pb-2 gap-5"
          : "min-h-dvh flex flex-col items-center justify-center px-5 py-10 gap-8"
      }
    >
      {/* Delicate cream script floating above envelope (standalone mode) */}
      {!embedded && (
        <div
          className={`text-center space-y-1 transition-opacity duration-500 ${
            phase === "fading" ? "opacity-0" : "opacity-100"
          }`}
        >
          <p
            dir="ltr"
            className="font-[family-name:var(--font-cormorant)] italic text-xs tracking-[0.26em] text-[#FAF3E6]/65 uppercase"
          >
            A Love Letter • Dec 22
          </p>
          <p className="font-[family-name:var(--font-amiri)] text-xl text-[#FAF3E6]/95">
            یک نامه برای تولد ۲۴ سالگیت
          </p>
        </div>
      )}

      {/* Interactive 3D Folded Cream Envelope */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="روی مهر بزن تا پاکت باز شه"
        className={`group relative w-full max-w-[350px] aspect-[1.45/1] cursor-pointer focus:outline-none transition-all duration-500 ${
          phase === "fading"
            ? "opacity-0 scale-95 -translate-y-3"
            : "-rotate-2 hover:rotate-0"
        }`}
        style={{ perspective: "1100px" }}
      >
        {/* Sliding letter glimpse emerging from inside */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-4 top-2 bottom-4 bg-[#FFFBF2] border border-[#E5D7C3] rounded-xs shadow-md flex flex-col items-center pt-4 transition-all duration-500 ease-out ${
            isOpening
              ? "-translate-y-14 opacity-100 delay-200"
              : "translate-y-0 opacity-0"
          }`}
        >
          <span
            dir="ltr"
            className="font-[family-name:var(--font-cormorant)] text-[10px] tracking-[0.26em] text-[#7A1420]/80 uppercase"
          >
            A Love Letter
          </span>
          <div className="w-24 h-px bg-[#7A1420]/15 mt-2" />
          <div className="w-32 h-px bg-[#7A1420]/10 mt-3" />
        </div>

        {/* Envelope back & pocket */}
        <div className="relative w-full h-full bg-[#F5EFE4] cream-paper-grain rounded-xs shadow-[0_24px_55px_-14px_rgba(30,3,6,0.7)] border border-[#DFD2BE] overflow-visible">
          {/* Side & bottom folded triangular flaps */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 248"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <polygon
              points="0,0 180,130 0,248"
              fill="#EFE6D7"
              stroke="#DDD0BC"
              strokeWidth="1"
            />
            <polygon
              points="360,0 180,130 360,248"
              fill="#F3EBDD"
              stroke="#DDD0BC"
              strokeWidth="1"
            />
            <polygon
              points="0,248 180,116 360,248"
              fill="#FAF3E6"
              stroke="#DDD0BC"
              strokeWidth="1"
            />
          </svg>

          {/* 3D Top triangular flap */}
          <div
            className="absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-500 ease-in-out"
            style={{
              transformStyle: "preserve-3d",
              transform: isOpening ? "rotateX(175deg)" : "rotateX(0deg)",
              zIndex: isOpening ? 5 : 20,
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 360 144"
              className="w-full h-full drop-shadow-[0_4px_8px_rgba(53,29,27,0.14)]"
              preserveAspectRatio="none"
            >
              <polygon
                points="0,0 360,0 180,140"
                fill="#FAF3E6"
                stroke="#DDD0BC"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Glossy crimson wax seal at flap tip */}
          <div
            className={`absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-300 ease-out ${
              isOpening
                ? "opacity-0 scale-125 rotate-12"
                : "opacity-100 scale-100 group-hover:scale-105"
            }`}
          >
            <WaxSeal size="md" variant="heart" />
          </div>
        </div>
      </button>

      {/* Hint below envelope */}
      <p
        className={`text-xs tracking-wide text-[#FAF3E6]/75 transition-opacity duration-300 ${
          isOpening ? "opacity-0" : "opacity-100"
        }`}
      >
        روی مُهر بزن تا پاکت باز شه
      </p>
    </div>
  );
}
