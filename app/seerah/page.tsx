import { PageHead } from "@/components/page-head";
import { seerahFull } from "@/constants/content";

export const metadata = { title: "السيرة — رواق" };

export default function SeerahPage() {
  return (
    <>
      <PageHead
        eyebrow="السيرة وقصص الأنبياء"
        title="السيرة النبوية"
        lead="سيرة النبي ﷺ مرتبة على الأحداث والسنوات، من المولد إلى الوداع."
        meta="١٠ محطات"
      />

      <div className="page py-12 lg:py-16">
        <div className="mx-auto max-w-[760px]">
          <ol className="border-s border-line ps-8">
            {seerahFull.map((event) => (
              <li key={event.title} className="relative pb-10 last:pb-0">
                <span className="absolute -start-[4px] top-[9px] h-[7px] w-[7px] rounded-full bg-rubric/70" />
                <p className="text-[11px] text-rubric/80">{event.year}</p>
                <p className="mt-1.5 font-display text-[22px] text-bone">{event.title}</p>
                <p className="mt-1 text-[12px] leading-[1.9] text-muted">{event.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
