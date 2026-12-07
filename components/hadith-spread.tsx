import { ArrowIcon } from "@/components/ui/icons";
import { hadithBookNames } from "@/constants/content";
import { getHadith } from "@/lib/api";
import { readNarrator } from "@/lib/hadith";
import { toArabic } from "@/lib/arabic";

export async function HadithSpread() {
  const item = await getHadith("bukhari", 1);
  const narrator = readNarrator(item?.narrator ?? "");
  const facts = [
    { label: "الكتاب", value: hadithBookNames.bukhari, faint: false },
    { label: "الباب", value: item?.chapter_arabic ?? "", faint: false },
    { label: "الراوي", value: narrator?.text ?? "", faint: Boolean(narrator && !narrator.mapped) },
    { label: "التخريج", value: item?.sunnah_ref ?? "", faint: false },
  ].filter((fact) => fact.value);

  return (
    <section id="hadith" className="border-t border-line bg-surface/40">
      <div className="page py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">حديث اليوم</p>
            <h2 className="mt-5 font-display text-[28px] leading-[1.5] lg:text-[34px]">
              أوّل ما يُقرأ في الصحيح.
            </h2>
          </div>
          <p className="text-[11.5px] text-faint">
            الحديث {toArabic(item?.hadith_number ?? "")} · {hadithBookNames.bukhari}
          </p>
        </div>

        <div className="mt-10 grid gap-10 border-t border-line pt-12 lg:grid-cols-[1fr_240px] lg:gap-24">
          <div>
            {item ? (
              <blockquote className="border-s border-rubric/40 ps-7 lg:ps-12">
                <p className="font-display text-[24px] leading-[2.15] text-bone lg:text-[34px] lg:leading-[2]">
                  {item.arabic}
                </p>
              </blockquote>
            ) : (
              <p className="text-[13px] text-muted">
                تعذّر تحميل الحديث من المصدر الآن.
              </p>
            )}
            {item?.sunnah_ref ? (
              <p className="mt-9 ps-7 text-[11.5px] text-faint lg:ps-12">{item.sunnah_ref}</p>
            ) : null}
          </div>

          <div>
            <dl>
              {facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-3.5">
                  <dt className="text-[10.5px] text-faint">{fact.label}</dt>
                  <dd
                    className={`mt-1.5 leading-[1.7] ${
                      fact.faint ? "text-[11px] text-muted" : "text-[12.5px] text-bone"
                    }`}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href="#hadith"
              className="mt-7 inline-flex items-center gap-2 text-[12px] text-rubric transition-opacity hover:opacity-80"
            >
              اقرأ التخريج كاملًا
              <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
