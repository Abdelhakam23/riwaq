import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { readSurah } from "@/lib/data";
import { toArabic } from "@/lib/arabic";

export default async function SurahPage({
  params,
}: {
  params: Promise<{ surah: string }>;
}) {
  const { surah } = await params;
  const number = Number(surah);
  const data = readSurah(number);
  if (!data) notFound();

  const previous = number > 1 ? number - 1 : null;
  const next = number < 114 ? number + 1 : null;

  return (
    <>
      <PageHead
        eyebrow="القرآن والتفسير"
        title={`سورة ${data.info.name}`}
        lead={`${data.info.revelation} · ${toArabic(data.info.ayahs)} آيات · التفسير الميسّر`}
        meta={data.info.translation}
      />

      <div className="page py-10 lg:py-14">
        <div className="mx-auto max-w-[860px]">
          {data.ayahs.map((ayah) => (
            <article key={ayah.number} className="border-b border-line py-7">
              <div className="flex items-start gap-5">
                <span className="mt-2 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border border-line text-[10px] text-faint">
                  {toArabic(ayah.number)}
                </span>
                <div className="flex-1">
                  <p className="font-quran text-[24px] leading-[2.3] text-bone sm:text-[27px]">
                    {ayah.arabic}
                  </p>
                  <p className="mt-4 text-[12.5px] leading-[2] text-muted">
                    {ayah.tafsir}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-2 text-left text-[11px] leading-[1.8] text-faint"
                  >
                    {ayah.translation}
                  </p>
                </div>
              </div>
            </article>
          ))}

          <div className="mt-10 flex items-center justify-between text-[12px] text-muted">
            {previous ? (
              <Link href={`/quran/${previous}`} className="hover:text-bone">
                → السورة السابقة
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/quran/${next}`} className="hover:text-bone">
                السورة التالية ←
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
