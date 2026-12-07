import { ArrowIcon } from "@/components/ui/icons";
import { adhkar, seerah } from "@/constants/content";

export function AdhkarSeerah() {
  return (
    <section className="border-t border-line">
      <div className="page grid gap-14 py-20 lg:grid-cols-2 lg:gap-24 lg:py-24">
        <div id="adhkar">
          <p className="eyebrow">الأذكار والأدعية</p>
          <h2 className="mt-5 font-display text-[28px] leading-[1.5] lg:text-[32px]">
            ذكرٌ لكل وقت.
          </h2>

          <div className="mt-9 border-t border-line">
            {adhkar.map((item) => (
              <a
                key={item.title}
                href="#adhkar"
                className="group flex items-center justify-between gap-6 border-b border-line py-5"
              >
                <div>
                  <p className="text-[14px] text-bone">{item.title}</p>
                  <p className="mt-1.5 text-[11.5px] text-faint">
                    {item.timing}
                  </p>
                </div>
                <ArrowIcon className="h-4 w-4 text-faint transition-all group-hover:-translate-x-1 group-hover:text-rubric" />
              </a>
            ))}
          </div>
        </div>

        <div id="seerah">
          <p className="eyebrow">السيرة وقصص الأنبياء</p>
          <h2 className="mt-5 font-display text-[28px] leading-[1.5] lg:text-[32px]">
            على ترتيب الأحداث.
          </h2>

          <ol className="mt-9 border-s border-line ps-7">
            {seerah.map((item) => (
              <li key={item.title} className="relative pb-8 last:pb-0">
                <span className="absolute -start-[3.5px] top-[7px] h-[6px] w-[6px] rounded-full bg-rubric/70" />
                <p className="text-[11px] text-rubric/80">{item.year}</p>
                <p className="mt-1.5 text-[14px] text-bone">{item.title}</p>
                <p className="mt-1 text-[11.5px] text-faint">{item.note}</p>
              </li>
            ))}
          </ol>

          <a
            href="#seerah"
            className="mt-8 inline-flex text-[12px] text-muted transition-colors hover:text-bone"
          >
            قصص الأنبياء من القرآن ←
          </a>
        </div>
      </div>
    </section>
  );
}
