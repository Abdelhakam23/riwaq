import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { ArrowIcon } from "@/components/ui/icons";
import { collections } from "@/constants/content";
import { hadithList } from "@/lib/data";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "موسوعة الحديث — رواق" };

export default function HadithPage() {
  return (
    <>
      <PageHead
        eyebrow="موسوعة الحديث"
        title="المجموعات"
        lead="الصحيحان والسنن، مع الراوي والحكم على الحديث وتخريجه."
        meta={`${toArabic(hadithList.length)} حديثًا`}
      />

      <div className="page py-12 lg:py-16">
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {collections.map((collection) => {
            const count = hadithList.filter((item) => item.slug === collection.slug).length;
            return (
              <Link
                key={collection.slug}
                href={`/hadith/${collection.slug}`}
                className="group bg-ink p-7 transition-colors hover:bg-raised"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-[24px] text-bone">{collection.name}</h2>
                  <ArrowIcon className="mt-2 h-4 w-4 text-faint transition-all group-hover:-translate-x-1 group-hover:text-rubric" />
                </div>
                <p className="mt-3 text-[12px] leading-[1.9] text-muted">{collection.note}</p>
                <p className="mt-5 text-[11px] text-faint">{toArabic(count)} حديثًا</p>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
