import { ArrowIcon } from "@/components/ui/icons";
import { sections } from "@/constants/content";

export function SectionsIndex() {
  return (
    <section id="quran" className="page py-20 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-8 border-b border-line pb-10">
        <div className="max-w-[62ch]">
          <p className="eyebrow">الأقسام</p>
          <h2 className="mt-5 font-display text-[30px] leading-[1.5] lg:text-[40px]">
            ستة أبواب، ومكتبة واحدة.
          </h2>
          <p className="mt-4 text-[12.5px] leading-[2] text-muted">
            كل باب مبني على مصادره، وكلها متصلة ببحث واحد يجمعها.
          </p>
        </div>
      </div>

      <div>
        {sections.map((section) => (
          <a
            key={section.index}
            href={section.href}
            className="group grid grid-cols-[42px_1fr] items-center gap-x-5 gap-y-4 border-b border-line py-7 lg:grid-cols-[86px_230px_1fr_130px_18px] lg:gap-x-8 lg:py-9"
          >
            <span className="ghost-num font-display text-[30px] leading-none lg:text-[50px]">
              {section.index}
            </span>

            <h3 className="font-display text-[22px] leading-tight text-bone lg:col-start-2 lg:text-[26px]">
              {section.title}
            </h3>

            <div className="col-start-2 lg:col-start-3">
              <p className="max-w-[60ch] text-[12.5px] leading-[1.95] text-muted">
                {section.description}
              </p>
              <p className="mt-2.5 font-display text-[15px] text-faint">
                «{section.sample}»
              </p>
            </div>

            <span className="hidden text-[11px] text-faint lg:block">
              {section.meta}
            </span>

            <ArrowIcon className="hidden h-4 w-4 text-faint transition-all group-hover:-translate-x-1 group-hover:text-rubric lg:block" />
          </a>
        ))}
      </div>
    </section>
  );
}
