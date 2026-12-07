import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { getSurah, getTafsir, getTranslators } from "@/lib/api";
import { findSurah } from "@/lib/quran";
import { toArabic } from "@/lib/arabic";

export default async function SurahPage({
  params,
  searchParams,
}: {
  params: Promise<{ surah: string }>;
  searchParams: Promise<{ translator?: string }>;
}) {
  const { surah } = await params;
  const { translator } = await searchParams;
  const number = Number(surah);
  const info = findSurah(number);
  if (!info) notFound();

  const translators = await getTranslators();
  const selected =
    translators.find((item) => item.translator === translator) ?? translators[0];

  const [text, tafsir] = await Promise.all([
    getSurah(number, selected.translator),
    getTafsir(number),
  ]);

  const ayahs =
    text?.ayahs.map((ayah, index) => ({
      number: ayah.ayah_number,
      arabic: ayah.arabic,
      translation: ayah.translation,
      tafsir: tafsir?.ayahs[index]?.translation ?? "",
    })) ?? [];

  const previous = number > 1 ? number - 1 : null;
  const next = number < 114 ? number + 1 : null;

  return (
    <>
      <PageHead
        eyebrow="القرآن والتفسير"
        title={`سورة ${info.name}`}
        lead={`${info.revelation} · ${toArabic(info.ayahs)} آيات · مع التفسير والترجمة`}
        meta={info.translation}
      />

      <div className="page py-10 lg:py-14">
        <div className="mx-auto max-w-[860px]">
          <form className="mb-10 flex flex-wrap items-center gap-3">
            <label htmlFor="translator" className="text-[12px] text-muted">
              الترجمة
            </label>
            <select
              id="translator"
              name="translator"
              defaultValue={selected.translator}
              className="h-11 rounded-xl border border-line bg-surface px-4 text-[13px] text-bone"
            >
              {translators.map((item) => (
                <option key={item.translator} value={item.translator}>
                  {item.translator_label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="h-11 rounded-xl bg-bone px-5 text-[13px] font-medium text-ink"
            >
              اعرض
            </button>
          </form>

          {ayahs.map((ayah) => (
            <article key={ayah.number} className="border-b border-line py-7">
              <div className="flex items-start gap-5">
                <span className="mt-2 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border border-line text-[10px] text-faint">
                  {toArabic(ayah.number)}
                </span>
                <div className="flex-1">
                  <p className="font-quran text-[24px] leading-[2.3] text-bone sm:text-[27px]">
                    {ayah.arabic}
                  </p>
                  <p className="mt-4 text-[12.5px] leading-[2] text-muted">
                    {ayah.tafsir}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-2 text-left text-[11px] leading-[1.8] text-faint"
                  >
                    {ayah.translation}
                  </p>
                </div>
              </div>
            </article>
          ))}

          {ayahs.length === 0 ? (
            <p className="py-10 text-[13px] text-muted">
              تعذّر تحميل السورة من المصدر الآن. جرّب إعادة التحميل بعد قليل.
            </p>
          ) : null}

          <div className="mt-10 flex items-center justify-between text-[12px] text-muted">
            {previous ? (
              <Link href={`/quran/${previous}`} className="hover:text-bone">
                → السورة السابقة
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/quran/${next}`} className="hover:text-bone">
                السورة التالية ←
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
