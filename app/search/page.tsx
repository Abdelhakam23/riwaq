import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { SearchIcon } from "@/components/ui/icons";
import { searchSite } from "@/lib/api";
import { hadithBookNames } from "@/constants/content";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "البحث — رواق" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().slice(0, 100);
  const results =
    query.length > 1
      ? await searchSite(query)
      : { hadith: [], duas: [], topics: [] };
  const total = results.hadith.length + results.duas.length + results.topics.length;

  return (
    <>
      <PageHead
        eyebrow="بحث شامل"
        title="البحث في الموسوعة"
        lead="بحث واحد في الحديث والأدعية ومواضيع القرآن."
      />

      <div className="page py-10 lg:py-14">
        <form
          action="/search"
          className="flex h-[60px] items-center gap-3 rounded-2xl border border-line bg-surface/80 px-4"
        >
          <SearchIcon className="h-[17px] w-[17px] shrink-0 text-faint" />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="حديث، دعاء، موضوع…"
            className="h-full w-full bg-transparent text-[14.5px] text-bone placeholder:text-faint focus:outline-none"
          />
          <button
            type="submit"
            className="h-10 shrink-0 rounded-xl bg-bone px-5 text-[13px] font-medium text-ink"
          >
            ابحث
          </button>
        </form>

        <p className="mt-3 text-[11px] text-faint">
          البحث النصي في المصدر متاح بالإنجليزية.
        </p>

        {query ? (
          <p className="mt-6 text-[11.5px] text-faint">
            {toArabic(total)} نتيجة عن «{query}»
          </p>
        ) : null}

        {results.hadith.length > 0 ? (
          <section className="mt-10">
            <p className="eyebrow">الحديث</p>
            <div className="mt-4 border-t border-line">
              {results.hadith.map((item) => (
                <Link
                  key={`${item.book}-${item.hadith_number}`}
                  href={`/hadith/${item.book}`}
                  className="block border-b border-line py-5"
                >
                  <p className="font-display text-[20px] leading-[2] text-bone">{item.arabic}</p>
                  <p className="mt-2 text-[11px] text-faint">
                    {hadithBookNames[item.book] ?? item.book_title} · {item.sunnah_ref}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {results.duas.length > 0 ? (
          <section className="mt-12">
            <p className="eyebrow">الأدعية</p>
            <div className="mt-4 border-t border-line">
              {results.duas.map((item) => (
                <div key={item.id} className="border-b border-line py-5">
                  <p className="font-quran text-[21px] leading-[2] text-bone">{item.arabic}</p>
                  <p className="mt-2 text-[11px] text-faint">{item.reference}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {results.topics.length > 0 ? (
          <section className="mt-12">
            <p className="eyebrow">مواضيع القرآن</p>
            <div className="mt-4 border-t border-line">
              {results.topics.map((item) => (
                <Link
                  key={item.verse_id}
                  href={`/quran/${item.verse_id.split(":")[0]}`}
                  className="block border-b border-line py-5"
                >
                  <p className="font-quran text-[21px] leading-[2] text-bone">{item.arabic}</p>
                  <p className="mt-2 text-[11px] text-faint">
                    {item.topic} · {item.surah_name} · {item.verse_id}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {query && total === 0 ? (
          <p className="mt-10 text-[13px] text-muted">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>
        ) : null}
      </div>
    </>
  );
}
