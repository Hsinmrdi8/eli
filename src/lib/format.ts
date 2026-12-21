const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function formatPersianNumber(value: number): string {
  return new Intl.NumberFormat("fa-IR").format(value);
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "۰:۰۰";
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const paddedSecs = secs < 10 ? `0${secs}` : `${secs}`;
  return toPersianDigits(`${mins}:${paddedSecs}`);
}

export interface BirthDuration {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface AnniversaryDuration {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getBirthDuration(
  birthDateISO: string,
  nowMs: number
): BirthDuration {
  const startMs = new Date(birthDateISO).getTime();
  const diffMs = Math.max(0, nowMs - startMs);

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export function getAnniversaryDuration(
  anniversaryISO: string,
  nowMs: number
): AnniversaryDuration {
  const start = new Date(anniversaryISO);
  const now = new Date(nowMs);

  if (now.getTime() <= start.getTime()) {
    return { years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = now.getFullYear() - start.getFullYear();
  const candidate = new Date(start.getTime());
  candidate.setFullYear(start.getFullYear() + years);

  if (candidate.getTime() > now.getTime()) {
    years -= 1;
    candidate.setFullYear(start.getFullYear() + years);
  }

  const diffMs = Math.max(0, now.getTime() - candidate.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  return { years, days, hours, minutes, seconds };
}
