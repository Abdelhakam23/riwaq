import { toArabic } from "@/lib/arabic";
import { getSurah } from "@/lib/api";
import { findSurah } from "@/lib/quran";

export async function MushafPage() {
  const surah = await getSurah(1, "yusuf_ali");
  const info = findSurah(1);
  const verses = (surah?.ayahs ?? []).filter((ayah) => Number(ayah.ayah_number) > 1);

  return (
    <div className="relative flex h-full flex-col justify-center bg-paper px-7 py-14 text-[#1B1A16] sm:px-12 lg:px-16 lg:py-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-4 border border-[#D2C3A6] sm:inset-6"
      />

      <div className="relative flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#C7B792]" />
            <p className="font-display text-[15px] text-[#6E6452]">سورة {info?.name}</p>
            <span className="h-px w-10 bg-[#C7B792]" />
          </div>

          <p className="mt-9 text-center font-quran text-[19px] leading-[2] text-[#3B3529]">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          {verses.length ? (
            <p className="mt-8 font-quran text-[23px] leading-[2.7] text-[#1B1A16] sm:text-[26px] sm:leading-[2.75]">
              {verses.map((ayah) => (
                <span key={ayah.ayah_number}>
                  {ayah.arabic}{" "}
                  <span className="mx-1.5 inline-flex h-[22px] w-[22px] translate-y-[-2px] items-center justify-center rounded-full border border-[#C0AD8C] align-middle font-sans text-[9.5px] text-[#8A7A5E]">
                    {toArabic(ayah.ayah_number)}
                  </span>{" "}
                </span>
              ))}
            </p>
          ) : (
            <p className="mt-8 text-center text-[12px] text-[#7A7060]">
              تعذّر تحميل النص الآن.
            </p>
          )}
        </div>

        <div>
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#D2C3A6] pt-5">
            <p className="text-[10.5px] text-[#8B8067]">
              {info?.revelation} · {toArabic(info?.ayahs ?? 0)} آيات · الجزء الأول
            </p>
            <a
              href="#quran"
              className="text-[11.5px] text-[#4A4436] underline decoration-[#BFB094] underline-offset-4 transition-colors hover:text-[#1B1A16]"
            >
              اقرأ التفسير
            </a>
          </div>

          <p className="mt-7 text-center font-display text-[12px] text-[#9A8E76]">
            ١
          </p>
        </div>
      </div>
    </div>
  );
}
