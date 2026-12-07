import type {
  DivineName,
  DuaBook,
  Hadith,
  HadithBook,
  HadithPage,
  PrayerData,
  SurahText,
  Tafsir,
  Topic,
  Translator,
} from "@/types/api";

const BASE = "https://sunnahsource.org/islamicapis/api/v1";

export const HADITH_PAGE_SIZE = 20;

const SEARCH_BOOKS = [
  "bukhari",
  "muslim",
  "abudawud",
  "tirmidhi",
  "nasai",
  "ibnmajah",
];

const apiGet = async <T>(
  endpoint: string,
  params: Record<string, string | number | undefined>,
  revalidate: number,
): Promise<T | null> => {
  const key = process.env.SUNNAHSOURCE_API_KEY;
  if (!key) return null;

  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([name, value]) => `${name}=${encodeURIComponent(String(value))}`)
    .join("&");

  try {
    const response = await fetch(`${BASE}/${endpoint}.php?${query}`, {
      headers: { "X-API-Key": key },
      next: { revalidate },
    });
    if (!response.ok) return null;
    const payload = await response.json();
    return payload?.success ? (payload.data as T) : null;
  } catch {
    return null;
  }
};

export const getHadithBooks = async (): Promise<HadithBook[] | null> => {
  const data = await apiGet<{ books: HadithBook[] }>("hadith", { lang: "en" }, 86400);
  return data?.books ?? null;
};

export const getHadithPage = (book: string, page: number) =>
  apiGet<HadithPage>("hadith", { lang: "en", book, page, limit: HADITH_PAGE_SIZE }, 3600);

export const getHadith = async (book: string, number: number): Promise<Hadith | null> => {
  const data = await apiGet<HadithPage>("hadith", { lang: "en", book, number }, 3600);
  return data?.hadiths[0] ?? null;
};

export const getTranslators = async (): Promise<Translator[]> => {
  const data = await apiGet<{ language?: { translators?: Translator[] } }>(
    "quran",
    { lang: "en" },
    86400,
  );
  const translators = data?.language?.translators ?? [];
  return translators.length ? translators : [{ lang: "en", translator: "yusuf_ali", translator_label: "Abdullah Yusuf Ali" }];
};

export const getSurah = (surah: number, translator: string) =>
  apiGet<SurahText>("quran", { lang: "en", surah, translator }, 3600);

export const getTafsir = (surah: number) => apiGet<Tafsir>("tafseer", { surah }, 86400);

export const getNames = async (): Promise<DivineName[] | null> => {
  const data = await apiGet<{ names: DivineName[] }>("allah-names", { lang: "en" }, 86400);
  return data?.names ?? null;
};

export const getDuas = (section?: string) =>
  apiGet<DuaBook>("duas", { lang: "en", section }, 86400);

export const getPrayerTimes = (city: string, country: string) =>
  apiGet<PrayerData>("prayer-times", { city, country, lang: "ar" }, 1800);

export const searchSite = async (query: string) => {
  const [duas, topics, ...hadith] = await Promise.all([
    apiGet<DuaBook>("duas", { lang: "en", q: query }, 3600),
    apiGet<{ topics: Topic[] }>("topics", { lang: "en", q: query, limit: 8 }, 3600),
    ...SEARCH_BOOKS.map((book) =>
      apiGet<HadithPage>("hadith", { lang: "en", book, q: query, limit: 4 }, 3600),
    ),
  ]);

  return {
    hadith: hadith.flatMap((page) => page?.hadiths ?? []),
    duas: (duas?.sections ?? []).flatMap((section) => section.duas),
    topics: topics?.topics ?? [],
  };
};
