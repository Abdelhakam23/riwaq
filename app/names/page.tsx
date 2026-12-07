import { PageHead } from "@/components/page-head";
import { nameMeanings } from "@/constants/content";
import { getNames } from "@/lib/api";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "أسماء الله الحسنى — رواق" };

export default async function NamesPage() {
  const names = await getNames();

  return (
    <>
      <PageHead
        eyebrow="أسماء الله الحسنى"
        title="التسعة والتسعون اسمًا"
        lead="الأسماء كما وردت، كل اسم بمعناه وترجمته."
        meta={`${toArabic(names?.length ?? 0)} اسمًا`}
      />

      <div className="page py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {(names ?? []).map((item) => (
            <div key={item.number} className="bg-ink px-5 py-7 transition-colors hover:bg-raised">
              <p className="font-display text-[26px] leading-none text-bone">{item.arabic}</p>
              <p className="mt-3 text-[10px] text-faint">{toArabic(item.number)}</p>
            </div>
          ))}
        </div>

        {names?.length ? (
          <div className="mt-16">
            <p className="eyebrow">المعاني</p>
            <div className="mt-6 grid gap-x-16 sm:grid-cols-2">
              {names.map((item) => (
                <div
                  key={item.number}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-4"
                >
                  <span className="font-display text-[21px] text-bone">{item.arabic}</span>
                  <span className="text-[11.5px] leading-[1.8] text-muted">
                    {nameMeanings[item.number] ?? item.meaning}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="py-10 text-[13px] text-muted">
            تعذّر تحميل الأسماء من المصدر الآن. جرّب إعادة التحميل بعد قليل.
          </p>
        )}
      </div>
    </>
  );
}
