import { toArabic } from "@/lib/arabic";

export type PrayerKey = "fajr" | "sunrise" | "dhuhr" | "asr" | "maghrib" | "isha";

export type PrayerTimes = Record<PrayerKey, string>;

export const PRAYER_LABELS: Record<PrayerKey, string> = {
  fajr: "الفجر",
  sunrise: "الشروق",
  dhuhr: "الظهر",
  asr: "العصر",
  maghrib: "المغرب",
  isha: "العشاء",
};

const ORDER: PrayerKey[] = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];

export const prayerOrder = ORDER;

export const toMinutes = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export const cairoClock = (date = new Date()): number => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  return toMinutes(parts);
};

export const nextPrayer = (times: PrayerTimes, now = cairoClock()) => {
  const key = ORDER.find((item) => toMinutes(times[item]) > now) ?? "fajr";
  const target = toMinutes(times[key]);
  const remaining = (target - now + 1440) % 1440;
  return { key, remaining };
};

export const remainingLabel = (minutes: number): string => {
  if (minutes <= 0) return "الآن";
  if (minutes < 60) return `بعد ${toArabic(minutes)} د`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0
    ? `بعد ${toArabic(hours)} س`
    : `بعد ${toArabic(hours)} س ${toArabic(rest)} د`;
};

export const hijriDate = (date = new Date()): string =>
  new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Cairo",
  }).format(date);

export const weekday = (date = new Date()): string =>
  new Intl.DateTimeFormat("ar-EG", {
    weekday: "long",
    timeZone: "Africa/Cairo",
  }).format(date);
