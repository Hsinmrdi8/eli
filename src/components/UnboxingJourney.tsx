"use client";

import { useState } from "react";
import { DEFAULT_JOURNEY_STEPS } from "@/lib/defaults";
import { toPersianDigits } from "@/lib/format";
import type { JourneyStep } from "@/lib/types";
import { EnvelopeSeal } from "./EnvelopeSeal";

interface UnboxingJourneyProps {
  steps?: JourneyStep[];
  onComplete: () => void;
}

export function UnboxingJourney({ steps, onComplete }: UnboxingJourneyProps) {
  const activeSteps =
    steps && steps.length > 0 ? steps : DEFAULT_JOURNEY_STEPS;
  const [stepIndex, setStepIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentStep = activeSteps[stepIndex] ?? activeSteps[0];
  const paragraphs = currentStep.body.split("\n\n").filter(Boolean);

  function handleNext() {
    if (isTransitioning) return;
    if (stepIndex + 1 >= activeSteps.length) {
      onComplete();
      return;
    }

    setIsTransitioning(true);
    window.setTimeout(() => {
      setStepIndex((prev) => prev + 1);
      setIsTransitioning(false);
    }, 240);
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-5 py-10">
      <div className="w-full max-w-[430px] space-y-6">
        {/* Progress indicator */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            {activeSteps.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === stepIndex
                    ? "w-6 bg-[#FAF3E6]"
                    : idx < stepIndex
                    ? "w-2 bg-[#FAF3E6]/65"
                    : "w-2 bg-[#FAF3E6]/25"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] text-[#F7EBD9]/75 tabular-nums">
            {toPersianDigits(stepIndex + 1)} از{" "}
            {toPersianDigits(activeSteps.length)}
          </span>
        </div>

        {/* Stationery card */}
        <div
          className={`relative bg-[#FFFBF2] cream-paper-grain rounded-xs px-6 py-7 shadow-[0_22px_50px_-14px_rgba(25,2,5,0.65)] transition-all duration-250 ease-out ${
            isTransitioning
              ? "opacity-0 translate-y-2"
              : "opacity-100 translate-y-0"
          }`}
        >
          {/* Double-border stationery frame */}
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
              {currentStep.badge}
            </span>

            <h1 className="font-[family-name:var(--font-amiri)] text-xl font-bold text-[#7A1420] leading-8">
              {currentStep.title}
            </h1>

            <div className="space-y-3.5 text-[15px] text-[#351D1B] font-normal leading-8">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {!currentStep.isEnvelopeTrigger && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full rounded-sm bg-[#7A1420] hover:bg-[#640D18] active:scale-[0.99] text-[#FAF3E6] text-xs font-medium tracking-wide py-3.5 shadow-[0_8px_18px_-6px_rgba(74,6,12,0.5)] transition-all duration-200 cursor-pointer"
                >
                  {currentStep.buttonLabel || "ادامه"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Embedded Envelope Seal on final journey step */}
        {currentStep.isEnvelopeTrigger && (
          <div
            className={`transition-opacity duration-300 ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            <EnvelopeSeal embedded onOpen={onComplete} />
          </div>
        )}
      </div>
    </div>
  );
}
