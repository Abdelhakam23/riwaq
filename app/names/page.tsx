import { PageHead } from "@/components/page-head";
import { divineNames } from "@/constants/content";
import { nameList } from "@/lib/data";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "أسماء الله الحسنى — رواق" };

export default function NamesPage() {
  return (
    <>
      <PageHead
        eyebrow="أسماء الله الحسنى"
        title="التسعة والتسعون اسمًا"
        lead="الأسماء كما وردت، كل اسم بمعناه ودليله، وما يتصل به من دعاء."
        meta={`${toArabic(nameList.length)} اسمًا`}
      />

      <div className="page py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {nameList.map((item) => (
            <div key={item.number} className="bg-ink px-5 py-7 transition-colors hover:bg-raised">
              <p className="font-display text-[26px] leading-none text-bone">{item.name}</p>
              <p className="mt-3 text-[10px] text-faint">{toArabic(item.number)}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="eyebrow">معاني مختارة</p>
          <div className="mt-6 grid gap-x-16 sm:grid-cols-2">
            {divineNames.map((item) => (
              <div key={item.name} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <span className="font-display text-[21px] text-bone">{item.name}</span>
                <span className="text-[11.5px] text-muted">{item.meaning}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
