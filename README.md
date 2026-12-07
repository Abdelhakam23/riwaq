# Riwaq

An Arabic-first Islamic reference site: Quran with tafsir, hadith collections, adhkar and duas, prayer times with the Hijri calendar, the 99 names, and the seerah.

![Home](docs/screenshots/home.png)

## Sections

| Route | What it does |
| --- | --- |
| `/` | Landing page: search, prayer times, section index, hadith of the day, names |
| `/quran` | Index of all 114 surahs |
| `/quran/[surah]` | Reader with the Arabic text, tafsir, and an English translation you can switch |
| `/hadith` | Hadith collections |
| `/hadith/[collection]` | Hadiths with narrator, grade, and reference |
| `/azkar` | Sections of duas and adhkar |
| `/duas` | The duas of one section, with their references |
| `/prayer-times` | Prayer times for a chosen city, with the Hijri date |
| `/names` | The 99 names of Allah |
| `/seerah` | Seerah timeline |
| `/stories` | Stories of the prophets |
| `/search` | One search across hadith, duas, and Quran topics |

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
```

Copy `.env.example` to `.env.local` and put the SunnahSource API key in it. Every request runs on the server, so the key never reaches the browser.

```bash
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
data/                surah index, and the prayer times fallback
lib/api.ts           the only module that calls the API
lib/quran.ts         surah index lookup
lib/prayer.ts        prayer time and Hijri date helpers
types/               shared types
```

Everything that reads content goes through `lib/api.ts`. Pages call it from the server, and each call is cached with `revalidate` so the site stays inside the API's rate limit.

## Data sources

| Content | Source |
| --- | --- |
| Quran text, translations, tafsir | [SunnahSource](https://sunnahsource.org) |
| Hadith, 18 collections | [SunnahSource](https://sunnahsource.org) |
| Duas and adhkar | [SunnahSource](https://sunnahsource.org) |
| The 99 names | [SunnahSource](https://sunnahsource.org) |
| Prayer times and the Hijri date | [SunnahSource](https://sunnahsource.org) |
| Quran topics | [SunnahSource](https://sunnahsource.org) |

`data/surahs.json` holds the 114 surahs' names, verse counts, and revelation place, because the API has no surah index endpoint. `data/prayer-times.json` is only the fallback shown when the prayer times call fails.

SunnahSource serves its hadith, duas, names, and topics content in English and Urdu, so those texts stay in the language the source sends.

## License

MIT
