import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { SearchIcon } from "@/components/ui/icons";
import { searchAll } from "@/lib/data";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "البحث — رواق" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = searchAll(q);
  const total =
    results.ayahs.length + results.hadith.length + results.names.length + results.azkar.length;

  return (
    <>
      <PageHead
        eyebrow="بحث شامل"
        title="البحث في الموسوعة"
        lead="بحث واحد في القرآن والحديث والأذكار والأسماء."
      />

      <div className="page py-10 lg:py-14">
        <form action="/search" className="flex h-[60px] items-center gap-3 rounded-2xl border border-line bg-surface/80 px-4">
          <SearchIcon className="h-[17px] w-[17px] shrink-0 text-faint" />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="آية، حديث، ذكر، اسم…"
            className="h-full w-full bg-transparent text-[14.5px] text-bone placeholder:text-faint focus:outline-none"
          />
          <button type="submit" className="h-10 shrink-0 rounded-xl bg-bone px-5 text-[13px] font-medium text-ink">
            ابحث
          </button>
        </form>

        {q ? (
          <p className="mt-6 text-[11.5px] text-faint">
            {toArabic(total)} نتيجة عن «{q}»
          </p>
        ) : null}

        {results.ayahs.length > 0 ? (
          <section className="mt-10">
            <p className="eyebrow">القرآن</p>
            <div className="mt-4 border-t border-line">
              {results.ayahs.map((ayah) => (
                <Link
                  key={`${ayah.surah}-${ayah.number}`}
                  href={`/quran/${ayah.surah}`}
                  className="block border-b border-line py-5"
                >
                  <p className="font-quran text-[21px] leading-[2] text-bone">{ayah.text}</p>
                  <p className="mt-2 text-[11px] text-faint">
                    سورة {ayah.name} · الآية {toArabic(ayah.number)}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {results.hadith.length > 0 ? (
          <section className="mt-12">
            <p className="eyebrow">الحديث</p>
            <div className="mt-4 border-t border-line">
              {results.hadith.map((item) => (
                <Link key={item.id} href={`/hadith/${item.slug}`} className="block border-b border-line py-5">
                  <p className="font-display text-[20px] leading-[2] text-bone">{item.arabic}</p>
                  <p className="mt-2 text-[11px] text-faint">{item.collection} · {item.grade}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {results.names.length > 0 ? (
          <section className="mt-12">
            <p className="eyebrow">الأسماء الحسنى</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {results.names.map((item) => (
                <Link key={item.number} href="/names" className="rounded-xl border border-line px-5 py-3 font-display text-[20px] text-bone">
                  {item.name}
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {results.azkar.length > 0 ? (
          <section className="mt-12">
            <p className="eyebrow">الأذكار</p>
            <div className="mt-4 border-t border-line">
              {results.azkar.map((item) => (
                <div key={item.id} className="border-b border-line py-4 text-[13.5px] text-bone">
                  {item.title}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {q && total === 0 ? (
          <p className="mt-10 text-[13px] text-muted">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>
        ) : null}
      </div>
    </>
  );
}
