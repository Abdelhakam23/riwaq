import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { duaSectionTitles } from "@/constants/content";
import { getDuas } from "@/lib/api";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "الأذكار — رواق" };

export default async function AzkarPage() {
  const book = await getDuas();
  const sections = book?.sections ?? [];

  return (
    <>
      <PageHead
        eyebrow="الأذكار والأدعية"
        title="الأذكار"
        lead="أبواب الذكر والدعاء من المصدر، كل باب بدعواته."
        meta={`${toArabic(book?.total ?? 0)} دعاءً`}
      />

      <div className="page py-12 lg:py-16">
        <div className="grid gap-x-16 sm:grid-cols-2">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`/duas?section=${section.id}`}
              className="flex items-center gap-5 border-b border-line py-4"
            >
              <span className="w-7 text-[11px] tabular-nums text-faint">
                {toArabic(section.id)}
              </span>
              <span className="flex-1 text-[14px] text-bone">
                {duaSectionTitles[section.id] ?? section.title}
              </span>
              <span className="text-[11px] text-faint">{toArabic(section.total)} دعاءً</span>
            </Link>
          ))}
        </div>

        {!sections.length ? (
          <p className="py-10 text-[13px] text-muted">
            تعذّر تحميل الأذكار من المصدر الآن. جرّب إعادة التحميل بعد قليل.
          </p>
        ) : null}
      </div>
    </>
  );
}
