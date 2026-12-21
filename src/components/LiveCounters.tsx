"use client";

import { useEffect, useState } from "react";
import {
  formatPersianNumber,
  getAnniversaryDuration,
  getBirthDuration,
  toPersianDigits,
} from "@/lib/format";

interface LiveCountersProps {
  birthDateISO: string;
  anniversaryISO: string;
}

export function LiveCounters({
  birthDateISO,
  anniversaryISO,
}: LiveCountersProps) {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  if (nowMs === null) {
    return (
      <section className="border-y border-[#FAF3E6]/18 divide-y divide-[#FAF3E6]/12">
        <div className="py-4 text-xs text-[#F7EBD9]/70">
          در حال محاسبه‌ی لحظه‌ها...
        </div>
        <div className="py-4 text-xs text-[#F7EBD9]/70">...</div>
      </section>
    );
  }

  const birth = getBirthDuration(birthDateISO, nowMs);
  const together = getAnniversaryDuration(anniversaryISO, nowMs);

  return (
    <section className="border-y border-[#FAF3E6]/20 divide-y divide-[#FAF3E6]/14 text-center px-2">
      <div className="py-4">
        <p className="text-[13px] leading-7 text-[#F7EBD9]/85 font-light tabular-nums">
          <span className="font-medium text-[#FFFBF2]">
            {formatPersianNumber(birth.days)}
          </span>{" "}
          روز و{" "}
          <span className="font-medium text-[#FFFBF2]">
            {toPersianDigits(birth.hours)}
          </span>{" "}
          ساعت و{" "}
          <span className="font-medium text-[#FFFBF2]">
            {toPersianDigits(birth.minutes)}
          </span>{" "}
          دقیقه و{" "}
          <span className="font-medium text-[#FFFBF2]">
            {toPersianDigits(birth.seconds)}
          </span>{" "}
          ثانیه از قشنگ‌تر شدن دنیا
        </p>
      </div>

      <div className="py-4">
        <p className="text-[13px] leading-7 text-[#F7EBD9]/85 font-light tabular-nums">
          <span className="font-medium text-[#FFFBF2]">
            {toPersianDigits(together.years)}
          </span>{" "}
          سال و{" "}
          <span className="font-medium text-[#FFFBF2]">
            {formatPersianNumber(together.days)}
          </span>{" "}
          روز و{" "}
          <span className="font-medium text-[#FFFBF2]">
            {toPersianDigits(together.hours)}
          </span>{" "}
          ساعت و{" "}
          <span className="font-medium text-[#FFFBF2]">
            {toPersianDigits(together.minutes)}
          </span>{" "}
          دقیقه و{" "}
          <span className="font-medium text-[#FFFBF2]">
            {toPersianDigits(together.seconds)}
          </span>{" "}
          ثانیه‌ست که کنار همیم
        </p>
      </div>
    </section>
  );
}
