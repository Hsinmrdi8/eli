"use client";

import { useEffect, useState } from "react";
import {
  decryptAllPhotos,
  decryptCapsuleContent,
  decryptVoiceNote,
  normalizePassphrase,
} from "@/lib/crypto";
import type { CapsuleContent, DecryptedPhotos } from "@/lib/types";
import { EnvelopeSeal } from "./EnvelopeSeal";
import { KeepsakesDeck } from "./KeepsakesDeck";
import { LetterSection } from "./LetterSection";
import { LiveCounters } from "./LiveCounters";
import { UnlockGate } from "./UnlockGate";
import { VoicePlayer } from "./VoicePlayer";

const STORAGE_KEY = "he_gift_22122002_key";

const EMPTY_PHOTOS: DecryptedPhotos = {
  hero: null,
  mini1: null,
  mini2: null,
};

type Stage = "checking" | "locked" | "sealed" | "open";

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

        setContent(decryptedContent);
        setVoiceUrl(decryptedVoice);
        setPhotos(decryptedPhotos);
        setStage("sealed");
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
      setContent(decryptedContent);
      setVoiceUrl(decryptedVoice);
      setPhotos(decryptedPhotos);
      setStage("sealed");
      return true;
    } catch {
      return false;
    }
  }

  function handleLock() {
    window.localStorage.removeItem(STORAGE_KEY);
    revokeMediaUrls(voiceUrl, photos);
    setVoiceUrl(null);
    setPhotos(EMPTY_PHOTOS);
    setContent(null);
    setStage("locked");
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

  if (stage === "sealed") {
    return <EnvelopeSeal onOpen={() => setStage("open")} />;
  }

  if (!content) return null;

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

      <div className="pt-2 space-y-8">
        <div className="w-12 h-px bg-[#FAF3E6]/25 mx-auto" />

        <a
          href={content.homeAppUrl}
          className="block w-full text-center rounded-sm bg-[#FAF3E6] hover:bg-[#FFFBF2] active:scale-[0.99] text-[#7A1420] text-sm font-medium py-3.5 shadow-[0_14px_30px_-10px_rgba(20,2,4,0.6)] ring-1 ring-inset ring-[#7A1420]/25 transition-all duration-200"
        >
          بیا بریم تو خونه‌مون
        </a>

        <footer className="pt-2 pb-4 flex flex-col items-center gap-3 text-center">
          <span
            dir="ltr"
            className="font-[family-name:var(--font-cormorant)] text-base tracking-[0.26em] text-[#F7EBD9]/75"
          >
            h·e
          </span>
          <button
            type="button"
            onClick={handleLock}
            className="text-[11px] text-[#F7EBD9]/55 hover:text-[#F7EBD9]/85 transition-colors cursor-pointer"
          >
            قفل کردن صفحه
          </button>
        </footer>
      </div>
    </main>
  );
}
