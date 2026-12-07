# Riwaq

An Arabic-first Islamic reference site: Quran with tafsir, hadith collections, adhkar and duas, prayer times with the Hijri calendar, the 99 names, and the seerah.

![Home](docs/screenshots/home.png)

## Sections

| Route | What it does |
| --- | --- |
| `/` | Landing page: search, prayer times, section index, hadith of the day, names |
| `/quran` | Index of all 114 surahs |
| `/quran/[surah]` | Reader with the Uthmani text, Muyassar tafsir, and an English translation |
| `/hadith` | Hadith collections |
| `/hadith/[collection]` | Hadiths with narrator, grade, and reference |
| `/azkar` | Adhkar categories |
| `/duas` | Quranic supplications with their references |
| `/prayer-times` | Prayer times for a chosen city, with the Hijri date |
| `/names` | The 99 names of Allah |
| `/seerah` | Seerah timeline |
| `/stories` | Stories of the prophets |
| `/search` | One search across Quran, hadith, adhkar, and names |

| Quran reader | Names |
| --- | --- |
| ![Quran](docs/screenshots/quran.png) | ![Names](docs/screenshots/names.png) |

| Prayer times | Mobile |
| --- | --- |
| ![Prayer times](docs/screenshots/prayer-times.png) | ![Mobile](docs/screenshots/home-mobile.png) |

## Stack

- Next.js 15 (App Router) and React 19, server components only
- TypeScript
- Tailwind CSS
- Amiri, Amiri Quran, and IBM Plex Sans Arabic, self-hosted in `app/fonts`
- No client-side JavaScript beyond what Next.js ships by default

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm start
```

## Project structure

```
app/                 routes (App Router)
  quran/[surah]/     surah reader
  hadith/[collection]/
components/          one component per page section
constants/           page copy, navigation, curated lists
data/                the content layer's JSON files
lib/data.ts          the only module that reads data
lib/prayer.ts        prayer time and Hijri date helpers
types/               shared types
```

Everything that reads content goes through `lib/data.ts`. Swapping the JSON files for a real API means changing that file only.

## Data

The content comes from public sources:

- Quran text, tafsir, and translations: [AlQuran Cloud](https://alquran.cloud/api)
- Prayer times: [AlAdhan](https://aladhan.com/prayer-times-api)
- Adhkar: [Hisn al-Muslim](https://www.hisnmuslim.com)
- Hadith and the site's JSON shape follow [SunnahSource](https://sunnahsource.org)

The hadith set currently holds a small starter collection. The data layer is shaped to take the full collections.

## License

MIT
