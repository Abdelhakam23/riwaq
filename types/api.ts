export type HadithBook = {
  book: string;
  title: string;
  count: number;
};

export type Hadith = {
  book: string;
  book_title: string;
  hadith_number: string;
  chapter_arabic: string;
  chapter_english: string;
  arabic: string;
  english: string;
  narrator: string;
  grading: string;
  grade_arabic: string;
  sunnah_ref: string;
  in_book_ref: string;
};

export type HadithPage = {
  book: string;
  book_title: string;
  page: number;
  limit: number;
  total: number;
  hadiths: Hadith[];
};

export type Ayah = {
  ayah_number: string;
  arabic: string;
  translation: string;
};

export type SurahText = {
  surah_number: number;
  surah_name_en: string;
  total_ayahs: number;
  translator?: string;
  translator_label?: string;
  ayahs: Ayah[];
};

export type Tafsir = {
  surah_number: number;
  ayahs: { ayah_number: string; translation: string }[];
};

export type Translator = {
  lang: string;
  translator: string;
  translator_label: string;
  default?: boolean;
};

export type DivineName = {
  number: number;
  arabic: string;
  transliteration: string;
  meaning: string;
};

export type Dua = {
  id: number;
  reference: string;
  arabic: string;
  translation: string;
};

export type DuaSection = {
  id: string;
  title: string;
  total: number;
  duas: Dua[];
};

export type DuaBook = {
  total: number;
  sections: DuaSection[];
};

export type Topic = {
  topic: string;
  sub_topic: string;
  surah_name: string;
  verse_id: string;
  arabic: string;
};

export type PrayerData = {
  location: { city: string; country: string; timezone: string };
  date: {
    hijri: {
      day: number;
      year: number;
      month: { name_ar: string };
      weekday_ar: string;
    };
  };
  method: { id: number; name: string };
  timings: Record<string, string>;
};
