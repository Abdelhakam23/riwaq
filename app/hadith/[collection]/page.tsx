import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { hadithBookNames } from "@/constants/content";
import { getHadithBooks, getHadithPage } from "@/lib/api";
import { readNarrator } from "@/lib/hadith";
import { toArabic } from "@/lib/arabic";

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ collection: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { collection } = await params;
  const { page } = await searchParams;
  const current = Math.max(Number(page) || 1, 1);

  const books = await getHadithBooks();
  if (books && !books.some((book) => book.book === collection)) notFound();

  const data = await getHadithPage(collection, current);
  const totalPages = data ? Math.ceil(data.total / data.limit) : 0;
  const name = hadithBookNames[collection] ?? data?.book_title ?? collection;

  return (
    <>
      <PageHead
        eyebrow="موسوعة الحديث"
        title={name}
        meta={data ? `${toArabic(data.total)} حديثًا` : undefined}
      />

      <div className="page py-10 lg:py-14">
        <div className="mx-auto max-w-[860px]">
          {(data?.hadiths ?? []).map((item) => {
            const narrator = readNarrator(item.narrator);
            return (
              <article key={item.hadith_number} className="border-b border-line py-8">
                <p className="text-[11px] text-faint">
                  {item.chapter_arabic}
                  {item.hadith_number ? ` · الحديث ${toArabic(item.hadith_number)}` : ""}
                </p>
                <p className="mt-4 font-display text-[22px] leading-[2.1] text-bone lg:text-[26px]">
                  {item.arabic}
                </p>
                <p dir="ltr" className="mt-4 text-left text-[12px] leading-[2] text-muted">
                  {item.english}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-faint">
                  {narrator ? (
                    <span className={narrator.mapped ? undefined : "text-[10px] opacity-70"}>
                      {narrator.text}
                    </span>
                  ) : null}
                  {item.grading ? <span className="text-rubric/80">{item.grading}</span> : null}
                  <span>{item.sunnah_ref}</span>
                </div>
              </article>
            );
          })}

          {!data ? (
            <p className="py-10 text-[13px] text-muted">
              تعذّر تحميل أحاديث هذه المجموعة الآن. جرّب إعادة التحميل بعد قليل.
            </p>
          ) : null}

          {data && totalPages > 1 ? (
            <div className="mt-10 flex items-center justify-between text-[12px] text-muted">
              {current > 1 ? (
                <Link href={`/hadith/${collection}?page=${current - 1}`} className="hover:text-bone">
                  → الأحاديث السابقة
                </Link>
              ) : (
                <span />
              )}
              <span className="text-[11px] text-faint">
                {toArabic(current)} / {toArabic(totalPages)}
              </span>
              {current < totalPages ? (
                <Link href={`/hadith/${collection}?page=${current + 1}`} className="hover:text-bone">
                  الأحاديث التالية ←
                </Link>
              ) : (
                <span />
              )}
            </div>
          ) : null}

          <Link href="/hadith" className="mt-10 inline-flex text-[12px] text-muted hover:text-bone">
            → كل المجموعات
          </Link>
        </div>
      </div>
    </>
  );
}
