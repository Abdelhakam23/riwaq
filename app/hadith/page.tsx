import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { ArrowIcon } from "@/components/ui/icons";
import { hadithBookNames } from "@/constants/content";
import { getHadithBooks } from "@/lib/api";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "موسوعة الحديث — رواق" };

export default async function HadithPage() {
  const books = await getHadithBooks();

  return (
    <>
      <PageHead
        eyebrow="موسوعة الحديث"
        title="المجموعات"
        lead="الصحيحان والسنن والمسانيد، مع الراوي والتخريج وترجمة الحديث."
        meta={`${toArabic(books?.length ?? 0)} كتابًا`}
      />

      <div className="page py-12 lg:py-16">
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {(books ?? []).map((book) => (
            <Link
              key={book.book}
              href={`/hadith/${book.book}`}
              className="group bg-ink p-7 transition-colors hover:bg-raised"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-display text-[24px] text-bone">
                  {hadithBookNames[book.book] ?? book.title}
                </h2>
                <ArrowIcon className="mt-2 h-4 w-4 text-faint transition-all group-hover:-translate-x-1 group-hover:text-rubric" />
              </div>
              <p className="mt-3 text-[12px] leading-[1.9] text-muted">{book.title}</p>
              <p className="mt-5 text-[11px] text-faint">{toArabic(book.count)} حديثًا</p>
            </Link>
          ))}
        </div>

        {!books ? (
          <p className="py-10 text-[13px] text-muted">
            تعذّر تحميل المجموعات من المصدر الآن. جرّب إعادة التحميل بعد قليل.
          </p>
        ) : null}
      </div>
    </>
  );
}
