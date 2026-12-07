import { ArrowIcon } from "@/components/ui/icons";
import { toArabic } from "@/lib/arabic";
import hadith from "@/data/hadith.json";

export function HadithSpread() {
  const item = hadith.items[0];
  const facts = [
    { label: "الكتاب", value: item.collection },
    { label: "الباب", value: item.book },
    { label: "الراوي", value: item.narrator },
    { label: "الحكم", value: item.grade },
  ];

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
            الحديث {toArabic(item.number ?? "")} · {item.grade}
          </p>
        </div>

        <div className="mt-10 grid gap-10 border-t border-line pt-12 lg:grid-cols-[1fr_240px] lg:gap-24">
          <div>
            <blockquote className="border-s border-rubric/40 ps-7 lg:ps-12">
              <p className="font-display text-[24px] leading-[2.15] text-bone lg:text-[34px] lg:leading-[2]">
                {item.arabic}
              </p>
            </blockquote>
            <p className="mt-9 ps-7 text-[11.5px] text-faint lg:ps-12">
              {item.reference}
            </p>
          </div>

          <div>
            <dl>
              {facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-3.5">
                  <dt className="text-[10.5px] text-faint">{fact.label}</dt>
                  <dd className="mt-1.5 text-[12.5px] leading-[1.7] text-bone">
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
