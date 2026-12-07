import { getNames } from "@/lib/api";

export async function NamesBand() {
  const names = (await getNames())?.slice(0, 6) ?? [];

  return (
    <section id="names" className="bg-paper text-[#1B1A16]">
      <div className="page grid gap-12 py-20 lg:grid-cols-[300px_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="text-[11px] text-[#8B8067]">أسماء الله الحسنى</p>
          <h2 className="mt-5 font-display text-[28px] leading-[1.5] text-[#1B1A16] lg:text-[32px]">
            تسعةٌ وتسعون اسمًا، تُقرأ بمعانيها.
          </h2>
          <p className="mt-6 max-w-[30ch] text-[12px] leading-[2] text-[#7A7060]">
            كل اسم بمعناه ودليله من الكتاب والسنة، وما يتصل به من دعاء.
          </p>
          <a
            href="#names"
            className="mt-8 inline-flex text-[12px] text-[#4A4436] underline decoration-[#BFB094] underline-offset-4 transition-colors hover:text-[#1B1A16]"
          >
            الأسماء كلها
          </a>
        </div>

        {names.length ? (
          <div className="grid grid-cols-2 gap-px bg-[#D2C3A6] sm:grid-cols-3">
            {names.map((item) => (
              <div
                key={item.number}
                className="bg-paper px-5 py-8 transition-colors hover:bg-[#E3D9C2]"
              >
                <p className="font-display text-[30px] leading-none text-[#1B1A16]">
                  {item.arabic}
                </p>
                <p className="mt-4 text-[11px] leading-[1.8] text-[#7A7060]">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[12px] text-[#7A7060]">تعذّر تحميل الأسماء الآن.</p>
        )}
      </div>
    </section>
  );
}
