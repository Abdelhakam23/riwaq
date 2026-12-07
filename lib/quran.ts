import surahs from "@/data/surahs.json";

export const surahList = surahs;

export const findSurah = (number: number) =>
  surahs.find((surah) => surah.number === number);
