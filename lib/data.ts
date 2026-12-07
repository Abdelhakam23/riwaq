import azkar from "@/data/azkar.json";
import hadith from "@/data/hadith.json";
import names from "@/data/names.json";
import quranAr from "@/data/quran-ar.json";
import quranEn from "@/data/quran-en.json";
import quranTafsir from "@/data/quran-tafsir.json";
import surahs from "@/data/surahs.json";

export const surahList = surahs;

export const findSurah = (number: number) => surahs.find((s) => s.number === number);

export const readSurah = (number: number) => {
  const info = findSurah(number);
  const arabic = quranAr.find((s) => s.number === number);
  const english = quranEn.find((s) => s.number === number);
  const tafsir = quranTafsir.find((s) => s.number === number);
  if (!info || !arabic) return null;
  return {
    info,
    ayahs: arabic.ayahs.map((ayah, index) => ({
      number: ayah.number,
      arabic: ayah.text.replace(/^\uFEFF/, ""),
      translation: english?.ayahs[index]?.text ?? "",
      tafsir: tafsir?.ayahs[index]?.text ?? "",
    })),
  };
};

export const hadithList = hadith.items;

export const readCollection = (slug: string) =>
  hadith.items.filter((item) => item.slug === slug);

export const nameList = names;

export const azkarList = azkar;

const strip = (value: string) =>
  value
    .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, "")
    .replace(/[ٱأإآ]/g, "ا")
    .replace(/ى/g, "ي");

export const searchAll = (query: string) => {
  const q = strip(query.trim());
  const empty = { ayahs: [], hadith: [], names: [], azkar: [] };
  if (q.length < 2) return empty;

  const ayahs: { surah: number; name: string; number: number; text: string }[] = [];
  for (const surah of quranAr) {
    if (ayahs.length > 11) break;
    for (const ayah of surah.ayahs) {
      if (strip(ayah.text).includes(q)) {
        ayahs.push({
          surah: surah.number,
          name: findSurah(surah.number)?.name ?? "",
          number: ayah.number,
          text: ayah.text.replace(/^\uFEFF/, ""),
        });
        if (ayahs.length > 11) break;
      }
    }
  }

  return {
    ayahs,
    hadith: hadith.items.filter((item) => strip(item.arabic).includes(q)).slice(0, 6),
    names: names.filter((item) => strip(item.name).includes(q)).slice(0, 6),
    azkar: azkar.filter((item) => strip(item.title).includes(q)).slice(0, 6),
  };
};
