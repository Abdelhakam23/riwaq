import { PageHead } from "@/components/page-head";
import { prophets } from "@/constants/content";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "قصص الأنبياء — رواق" };

export default function StoriesPage() {
  return (
    <>
      <PageHead
        eyebrow="السيرة وقصص الأنبياء"
        title="قصص الأنبياء"
        lead="قصص الأنبياء كما وردت في القرآن الكريم، مرتبة على أسمائهم."
        meta={`${toArabic(prophets.length)} نبيًا`}
      />

      <div className="page py-12 lg:py-16">
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {prophets.map((prophet, index) => (
            <div key={prophet.name} className="bg-ink p-7 transition-colors hover:bg-raised">
              <p className="text-[10.5px] text-faint">{toArabic(index + 1)}</p>
              <p className="mt-3 font-display text-[24px] text-bone">{prophet.name}</p>
              <p className="mt-2 text-[11.5px] leading-[1.9] text-muted">{prophet.note}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
