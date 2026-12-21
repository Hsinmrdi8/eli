"use client";

import { useEffect, useRef, useState } from "react";
import { formatAudioTime } from "@/lib/format";

interface VoicePlayerProps {
  voiceUrl: string;
}

export function VoicePlayer({ voiceUrl }: VoicePlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, [voiceUrl]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = audio.play();
    setIsPlaying(true);
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const nextTime = Number(e.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section className="relative pt-2">
      {/* Tiny translucent washi-tape corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-0.5 right-5 z-20 w-10 h-3.5 bg-[#FAF3E6]/30 backdrop-blur-[1px] border border-[#FAF3E6]/20 -rotate-12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-0.5 left-5 z-20 w-10 h-3.5 bg-[#FAF3E6]/30 backdrop-blur-[1px] border border-[#FAF3E6]/20 rotate-12"
      />

      <div className="relative bg-[#FAF3E6] cream-paper-grain rounded-xs px-5 py-4 shadow-[0_14px_34px_-12px_rgba(25,2,5,0.6)] border border-[#E5D7C3]">
        {/* Subtle stitched dashed inner border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 border border-dashed border-[#7A1420]/18"
        />

        <audio ref={audioRef} src={voiceUrl} preload="metadata" playsInline />

        <div className="relative z-10 flex items-center gap-4">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "توقف صدا" : "پخش صدا"}
            className="shrink-0 w-11 h-11 rounded-full bg-[#7A1420] hover:bg-[#640D18] active:scale-95 text-[#FAF3E6] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-[0_4px_12px_rgba(74,6,12,0.4)] ring-1 ring-inset ring-[#FAF3E6]/25"
          >
            {isPlaying ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
              >
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current -mr-0.5"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-[family-name:var(--font-amiri)] text-sm font-bold text-[#7A1420] truncate">
                صدای من برای تولد ۲۴ سالگیت
              </span>
              <span
                dir="ltr"
                className="text-[11px] text-[#8E6E6A] tabular-nums shrink-0"
              >
                {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
              </span>
            </div>

            <div className="relative h-1.5 bg-[#7A1420]/15 rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 right-0 bg-[#9E1420] rounded-full transition-[width] duration-150"
                style={{ width: `${progressPercent}%` }}
              />
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="پیشرفت پخش صدا"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
