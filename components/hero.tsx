import { MushafPage } from "@/components/mushaf-page";
import { SearchIcon } from "@/components/ui/icons";
import { quickSearches } from "@/constants/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="page grid items-stretch gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-0">
        <div className="animate-rise py-12 lg:py-20 lg:pe-16">
          <p className="flex items-center gap-2.5 text-[11.5px] text-faint">
            <span className="h-[5px] w-[5px] rounded-full bg-rubric" />
            موسوعة إسلامية شاملة
          </p>

          <h1 className="mt-8 font-display text-[40px] leading-[1.5] sm:text-[52px] lg:text-[62px] lg:leading-[1.44]">
            أصولُ العلم الشرعي
            <br />
            في مكانٍ واحد
            <span className="text-rubric">.</span>
          </h1>

          <p className="mt-7 max-w-[45ch] text-[14.5px] leading-[2.1] text-muted">
            القرآن وتفسيره، والحديث بمصادره، والأذكار والأدعية، ومواقيت الصلاة،
            وأسماء الله الحسنى، والسيرة النبوية. مكتبة واحدة مرتّبة، تُقرأ على
            مهل.
          </p>

          <form
            id="search"
            action="/search"
            className="mt-10 flex h-[62px] items-center gap-3 rounded-2xl border border-line bg-surface/80 px-4 transition-colors focus-within:border-rubric/50 focus-within:bg-surface"
          >
            <SearchIcon className="h-[17px] w-[17px] shrink-0 text-faint" />
            <input
              type="search"
              name="q"
              placeholder="آية، حديث، ذكر، اسم…"
              className="h-full w-full bg-transparent text-[14.5px] text-bone placeholder:text-faint focus:outline-none"
            />
            <button
              type="submit"
              className="h-10 shrink-0 rounded-xl bg-bone px-5 text-[13px] font-medium text-ink transition-colors hover:bg-paper"
            >
              ابحث
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-faint">
            <span>الأكثر بحثًا</span>
            {quickSearches.map((item) => (
              <a
                key={item}
                href="/search"
                className="underline decoration-line underline-offset-4 transition-colors hover:text-bone"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <div className="bleed-end -ms-6 animate-rise [animation-delay:120ms] md:-ms-10 lg:ms-0 lg:min-h-[620px]">
          <MushafPage />
        </div>
      </div>
    </section>
  );
}
