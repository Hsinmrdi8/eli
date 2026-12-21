"use client";

import { useEffect, useState } from "react";
import {
  decryptAllPhotos,
  decryptCapsuleContent,
  decryptVoiceNote,
  normalizePassphrase,
} from "@/lib/crypto";
import { DEFAULT_BRIDGE } from "@/lib/defaults";
import type { CapsuleContent, DecryptedPhotos } from "@/lib/types";
import { EnvelopeSeal } from "./EnvelopeSeal";
import { KeepsakesDeck } from "./KeepsakesDeck";
import { LetterSection } from "./LetterSection";
import { LiveCounters } from "./LiveCounters";
import { UnboxingJourney } from "./UnboxingJourney";
import { UnlockGate } from "./UnlockGate";
import { VoicePlayer } from "./VoicePlayer";

const STORAGE_KEY = "he_gift_22122002_key";
const UNBOXING_DONE_KEY = "he_gift_22122002_unboxed";

const EMPTY_PHOTOS: DecryptedPhotos = {
  hero: null,
  mini1: null,
  mini2: null,
};

type Stage = "checking" | "locked" | "journey" | "sealed" | "open";

function revokeMediaUrls(voiceUrl: string | null, photos: DecryptedPhotos) {
  if (voiceUrl) URL.revokeObjectURL(voiceUrl);
  if (photos.hero) URL.revokeObjectURL(photos.hero);
  if (photos.mini1) URL.revokeObjectURL(photos.mini1);
  if (photos.mini2) URL.revokeObjectURL(photos.mini2);
}

export function TimeCapsuleApp() {
  const [stage, setStage] = useState<Stage>("checking");
  const [content, setContent] = useState<CapsuleContent | null>(null);
  const [voiceUrl, setVoiceUrl] = useState<string | null>(null);
  const [photos, setPhotos] = useState<DecryptedPhotos>(EMPTY_PHOTOS);

  useEffect(() => {
    let cancelled = false;

    async function tryAutoUnlock() {
      try {
        const savedKey = window.localStorage.getItem(STORAGE_KEY);
        if (!savedKey) {
          if (!cancelled) setStage("locked");
          return;
        }

        const [decryptedContent, decryptedVoice, decryptedPhotos] =
          await Promise.all([
            decryptCapsuleContent(savedKey),
            decryptVoiceNote(savedKey),
            decryptAllPhotos(savedKey),
          ]);

        if (cancelled) {
          revokeMediaUrls(decryptedVoice, decryptedPhotos);
          return;
        }

        const hasUnboxed = Boolean(
          window.localStorage.getItem(UNBOXING_DONE_KEY)
        );
        setContent(decryptedContent);
        setVoiceUrl(decryptedVoice);
        setPhotos(decryptedPhotos);
        setStage(hasUnboxed ? "sealed" : "journey");
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
        if (!cancelled) setStage("locked");
      }
    }

    tryAutoUnlock();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      revokeMediaUrls(voiceUrl, photos);
    };
  }, [voiceUrl, photos]);

  async function handleUnlock(passphrase: string): Promise<boolean> {
    try {
      const normalized = normalizePassphrase(passphrase);
      const [decryptedContent, decryptedVoice, decryptedPhotos] =
        await Promise.all([
          decryptCapsuleContent(normalized),
          decryptVoiceNote(normalized),
          decryptAllPhotos(normalized),
        ]);

      window.localStorage.setItem(STORAGE_KEY, normalized);
      const hasUnboxed = Boolean(
        window.localStorage.getItem(UNBOXING_DONE_KEY)
      );

      setContent(decryptedContent);
      setVoiceUrl(decryptedVoice);
      setPhotos(decryptedPhotos);
      setStage(hasUnboxed ? "sealed" : "journey");
      return true;
    } catch {
      return false;
    }
  }

  function handleJourneyComplete() {
    window.localStorage.setItem(UNBOXING_DONE_KEY, "1");
    setStage("open");
  }

  function handleLock() {
    window.localStorage.removeItem(STORAGE_KEY);
    revokeMediaUrls(voiceUrl, photos);
    setVoiceUrl(null);
    setPhotos(EMPTY_PHOTOS);
    setContent(null);
    setStage("locked");
  }

  function handleReplayJourney() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStage("journey");
  }

  if (stage === "checking") {
    return (
      <div className="min-h-dvh flex items-center justify-center px-5">
        <div
          dir="ltr"
          className="font-[family-name:var(--font-cormorant)] text-xl tracking-[0.26em] text-[#FAF3E6]/60 animate-pulse"
        >
          h·e
        </div>
      </div>
    );
  }

  if (stage === "locked") {
    return <UnlockGate onUnlock={handleUnlock} />;
  }

  if (stage === "journey") {
    return (
      <UnboxingJourney
        steps={content?.journeySteps}
        onComplete={handleJourneyComplete}
      />
    );
  }

  if (stage === "sealed") {
    return <EnvelopeSeal onOpen={() => setStage("open")} />;
  }

  if (!content) return null;

  const bridge = content.bridge ?? DEFAULT_BRIDGE;
  const bridgeParagraphs = bridge.note.split("\n\n").filter(Boolean);

  return (
    <main className="max-w-[460px] mx-auto px-5 py-10 space-y-9 animate-calm-unfold">
      <LetterSection
        title={content.letterTitle}
        paragraphs={content.letterParagraphs}
        signature={content.letterSignature}
        toName={content.toName ?? content.partnerName}
        fromName={content.fromName}
        heroPhotoCaption={content.heroPhotoCaption}
        mini1Caption={content.mini1Caption}
        mini2Caption={content.mini2Caption}
        photos={photos}
      />

      {voiceUrl && <VoicePlayer voiceUrl={voiceUrl} />}

      <LiveCounters
        birthDateISO={content.birthDateISO}
        anniversaryISO={content.anniversaryISO}
      />

      <KeepsakesDeck keepsakes={content.keepsakes} />

      {/* Final Reveal Bridge */}
      <section className="pt-2 space-y-8">
        <div className="w-12 h-px bg-[#FAF3E6]/25 mx-auto" />

        <div className="relative bg-[#FFFBF2] cream-paper-grain rounded-xs px-6 py-7 shadow-[0_22px_50px_-14px_rgba(25,2,5,0.65)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-[#7A1420]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 border border-[#7A1420]/10"
          />

          <div className="relative z-10 space-y-4">
            <span className="inline-block text-[11px] font-medium text-[#7A1420] bg-[#7A1420]/8 border border-[#7A1420]/18 rounded-xs px-2.5 py-0.5">
              {bridge.eyebrow}
            </span>

            <h2 className="font-[family-name:var(--font-amiri)] text-xl font-bold text-[#7A1420] leading-8">
              {bridge.title}
            </h2>

            <div className="space-y-3.5 text-[15px] text-[#351D1B] font-normal leading-8">
              {bridgeParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={content.homeAppUrl}
                className="block w-full text-center rounded-sm bg-[#7A1420] hover:bg-[#640D18] active:scale-[0.99] text-[#FAF3E6] text-xs font-medium tracking-wide py-3.5 shadow-[0_8px_18px_-6px_rgba(74,6,12,0.5)] transition-all duration-200"
              >
                {bridge.buttonLabel}
              </a>
            </div>
          </div>
        </div>

        <footer className="pt-2 pb-4 flex flex-col items-center gap-3 text-center">
          <span
            dir="ltr"
            className="font-[family-name:var(--font-cormorant)] text-base tracking-[0.26em] text-[#F7EBD9]/75"
          >
            h·e
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleReplayJourney}
              className="text-[11px] text-[#F7EBD9]/55 hover:text-[#F7EBD9]/85 transition-colors cursor-pointer"
            >
              مرور دوباره‌ی مسیر امشب
            </button>
            <span className="text-[#F7EBD9]/25 text-[10px]">•</span>
            <button
              type="button"
              onClick={handleLock}
              className="text-[11px] text-[#F7EBD9]/55 hover:text-[#F7EBD9]/85 transition-colors cursor-pointer"
            >
              قفل کردن صفحه
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
