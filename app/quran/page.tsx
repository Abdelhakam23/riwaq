import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { ArrowIcon } from "@/components/ui/icons";
import { surahList } from "@/lib/quran";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "فهرس السور — رواق" };

export default function QuranPage() {
  return (
    <>
      <PageHead
        eyebrow="القرآن والتفسير"
        title="فهرس السور"
        lead="المصحف كاملًا بالرسم العثماني، مع تفسير مختصر لكل آية وترجمة إنجليزية للمعاني."
        meta="١١٤ سورة"
      />

      <div className="page py-12 lg:py-16">
        <div className="grid gap-x-16 sm:grid-cols-2">
          {surahList.map((surah) => (
            <Link
              key={surah.number}
              href={`/quran/${surah.number}`}
              className="group flex items-center gap-5 border-b border-line py-4"
            >
              <span className="w-7 text-[11px] tabular-nums text-faint">
                {toArabic(surah.number)}
              </span>
              <span className="flex-1 font-display text-[21px] text-bone">
                {surah.name}
              </span>
              <span className="text-[11px] text-faint">
                {surah.revelation} · {toArabic(surah.ayahs)} آيات
              </span>
              <ArrowIcon className="h-3.5 w-3.5 text-faint transition-all group-hover:-translate-x-1 group-hover:text-rubric" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
