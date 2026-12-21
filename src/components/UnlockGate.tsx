"use client";

import { useState, type FormEvent } from "react";
import { WaxSeal } from "./WaxSeal";

const UNLOCK_PROMPT = "تاریخ اولین باری که با هم رو در رو حرف زدیم";
const INVALID_HINT = "دوباره امتحان کن، خودت بلدیش";

interface UnlockGateProps {
  onUnlock: (passphrase: string) => Promise<boolean>;
}

export function UnlockGate({ onUnlock }: UnlockGateProps) {
  const [passphrase, setPassphrase] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!passphrase.trim() || isChecking) return;

    setIsChecking(true);
    setHasError(false);

    const ok = await onUnlock(passphrase);
    if (!ok) {
      setHasError(true);
      setShakeKey((prev) => prev + 1);
      setIsChecking(false);
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center px-5 py-10">
      <div
        key={shakeKey}
        className={`relative w-full max-w-[390px] bg-[#FAF3E6] cream-paper-grain rounded-sm px-6 pt-11 pb-8 shadow-[0_24px_55px_-14px_rgba(30,3,6,0.65)] text-center -rotate-[0.8deg] transition-transform ${
          hasError ? "animate-gentle-shake" : ""
        }`}
      >
        {/* Double-border vintage calling card frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#7A1420]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3.5 border border-[#7A1420]/12"
        />

        {/* Top wax seal badge */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2">
          <WaxSeal size="sm" variant="monogram" />
        </div>

        <div className="relative z-10 space-y-5">
          <div className="space-y-1">
            <div
              dir="ltr"
              className="font-[family-name:var(--font-cormorant)] italic text-[11px] tracking-[0.24em] text-[#8E6E6A] uppercase"
            >
              Private Keepsake
            </div>
            <p className="font-[family-name:var(--font-amiri)] text-lg text-[#7A1420]">
              {UNLOCK_PROMPT}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 px-2">
            <input
              type="password"
              value={passphrase}
              onChange={(e) => {
                setPassphrase(e.target.value);
                if (hasError) setHasError(false);
              }}
              placeholder="••••••"
              autoComplete="off"
              autoFocus
              disabled={isChecking}
              className="w-full bg-transparent border-b-2 border-[#7A1420]/30 focus:border-[#7A1420] px-3 py-2.5 text-center text-sm text-[#351D1B] placeholder:text-[#8E6E6A]/55 focus:outline-none transition-colors"
            />

            <button
              type="submit"
              disabled={isChecking || !passphrase.trim()}
              className="w-full rounded-sm bg-[#7A1420] hover:bg-[#640D18] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-[#FAF3E6] text-xs font-medium tracking-wide py-3 shadow-[0_6px_16px_-6px_rgba(74,6,12,0.5)] transition-all duration-200 cursor-pointer"
            >
              {isChecking ? "در حال باز کردن..." : "باز کردن پاکت"}
            </button>
          </form>

          <div className="min-h-5 flex items-center justify-center">
            {hasError && (
              <p className="text-xs text-[#9E1420] transition-opacity duration-200">
                {INVALID_HINT}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
