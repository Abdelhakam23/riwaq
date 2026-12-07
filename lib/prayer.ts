import { toArabic } from "@/lib/arabic";
import type { PrayerData } from "@/types/api";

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

export const DEFAULT_CITY = {
  slug: "cairo",
  name: "القاهرة",
  city: "Cairo",
  country: "Egypt",
};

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

export const remainingLabel = (minutes: number): string => {
  if (minutes <= 0) return "الآن";
  if (minutes < 60) return `بعد ${toArabic(minutes)} د`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0
    ? `بعد ${toArabic(hours)} س`
    : `بعد ${toArabic(hours)} س ${toArabic(rest)} د`;
};

export const hijriLabel = (hijri: PrayerData["date"]["hijri"]): string =>
  `${toArabic(hijri.day)} ${hijri.month.name_ar} ${toArabic(hijri.year)}`;

const METHOD_LABELS: Record<number, string> = {
  1: "جامعة العلوم الإسلامية بكراتشي",
  2: "الجمعية الإسلامية لأمريكا الشمالية",
  3: "رابطة العالم الإسلامي",
  4: "أم القرى",
  5: "الهيئة المصرية العامة للمساحة",
  8: "منطقة الخليج",
  9: "الكويت",
  10: "قطر",
  13: "رئاسة الشؤون الدينية التركية",
};

export const methodLabel = (method?: PrayerData["method"]): string =>
  method ? METHOD_LABELS[method.id] ?? method.name : "";
