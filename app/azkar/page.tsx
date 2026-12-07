import { PageHead } from "@/components/page-head";
import { azkarList } from "@/lib/data";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "الأذكار — رواق" };

export default function AzkarPage() {
  return (
    <>
      <PageHead
        eyebrow="الأذكار والأدعية"
        title="الأذكار"
        lead="أذكار الصباح والمساء والنوم والسفر، مرتبة بمواضعها ومواقيتها."
        meta={`${toArabic(azkarList.length)} بابًا`}
      />

      <div className="page py-12 lg:py-16">
        <div className="grid gap-x-16 sm:grid-cols-2">
          {azkarList.map((item) => (
            <div key={item.id} className="flex items-center gap-5 border-b border-line py-4">
              <span className="w-7 text-[11px] tabular-nums text-faint">
                {toArabic(item.id)}
              </span>
              <span className="flex-1 text-[14px] text-bone">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
