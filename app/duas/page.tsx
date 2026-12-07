import { PageHead } from "@/components/page-head";
import { duas } from "@/constants/content";
import { readSurah } from "@/lib/data";
import { toArabic } from "@/lib/arabic";

export const metadata = { title: "الأدعية — رواق" };

export default function DuasPage() {
  const items = duas.map((dua) => {
    const surah = readSurah(dua.surah);
    const ayah = surah?.ayahs.find((item) => item.number === dua.ayah);
    return { ...dua, text: ayah?.arabic ?? "", tafsir: ayah?.tafsir ?? "" };
  });

  return (
    <>
      <PageHead
        eyebrow="الأذكار والأدعية"
        title="أدعية القرآن"
        lead="أدعية مأخوذة من آيات القرآن، بمواضعها وتفسيرها."
        meta={`${toArabic(items.length)} أدعية`}
      />

      <div className="page py-12 lg:py-16">
        <div className="mx-auto max-w-[860px]">
          {items.map((item) => (
            <article key={item.title} className="border-b border-line py-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[19px] text-bone">{item.title}</h2>
                <p className="text-[11px] text-faint">
                  سورة {readSurah(item.surah)?.info.name} · الآية {toArabic(item.ayah)}
                </p>
              </div>
              <p className="mt-4 font-quran text-[23px] leading-[2.3] text-bone">{item.text}</p>
              <p className="mt-3 text-[12px] leading-[2] text-muted">{item.tafsir}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
