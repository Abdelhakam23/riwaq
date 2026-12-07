import { PageHead } from "@/components/page-head";
import { duaSectionTitles } from "@/constants/content";
import { getDuas } from "@/lib/api";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "الأدعية — رواق" };

export default async function DuasPage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string }>;
}) {
  const { section } = await searchParams;
  const book = await getDuas();
  const sections = book?.sections ?? [];
  const selected = sections.find((item) => item.id === section) ?? sections[0];
  const items = selected?.duas ?? [];

  return (
    <>
      <PageHead
        eyebrow="الأذكار والأدعية"
        title="الأدعية"
        lead={selected ? duaSectionTitles[selected.id] ?? selected.title : undefined}
        meta={`${toArabic(items.length)} دعاءً`}
      />

      <div className="page py-12 lg:py-16">
        <div className="mx-auto max-w-[860px]">
          {sections.length ? (
            <form className="mb-10 flex flex-wrap items-center gap-3">
              <label htmlFor="section" className="text-[12px] text-muted">
                الباب
              </label>
              <select
                id="section"
                name="section"
                defaultValue={selected?.id}
                className="h-11 rounded-xl border border-line bg-surface px-4 text-[13px] text-bone"
              >
                {sections.map((item) => (
                  <option key={item.id} value={item.id}>
                    {duaSectionTitles[item.id] ?? item.title}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="h-11 rounded-xl bg-bone px-5 text-[13px] font-medium text-ink"
              >
                اعرض
              </button>
            </form>
          ) : null}

          {items.map((dua) => (
            <article key={dua.id} className="border-b border-line py-7">
              <p className="text-[11px] text-faint">{dua.reference}</p>
              <p className="mt-4 font-quran text-[23px] leading-[2.3] text-bone">{dua.arabic}</p>
              <p dir="ltr" className="mt-3 text-left text-[12px] leading-[2] text-muted">
                {dua.translation}
              </p>
            </article>
          ))}

          {!items.length ? (
            <p className="py-10 text-[13px] text-muted">
              تعذّر تحميل الأدعية من المصدر الآن. جرّب إعادة التحميل بعد قليل.
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
}
