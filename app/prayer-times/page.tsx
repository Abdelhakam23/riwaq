import { PageHead } from "@/components/page-head";
import { getPrayerTimes } from "@/lib/api";
import {
  DEFAULT_CITY,
  PRAYER_LABELS,
  hijriLabel,
  methodLabel,
  prayerOrder,
} from "@/lib/prayer";
import { toArabic } from "@/lib/arabic";
import fallback from "@/data/prayer-times.json";

export const metadata = { title: "مواقيت الصلاة — رواق" };

const cities = [
  DEFAULT_CITY,
  { slug: "alexandria", name: "الإسكندرية", city: "Alexandria", country: "Egypt" },
  { slug: "makkah", name: "مكة المكرمة", city: "Makkah", country: "Saudi Arabia" },
  { slug: "madinah", name: "المدينة المنورة", city: "Medina", country: "Saudi Arabia" },
  { slug: "riyadh", name: "الرياض", city: "Riyadh", country: "Saudi Arabia" },
  { slug: "dubai", name: "دبي", city: "Dubai", country: "United Arab Emirates" },
  { slug: "amman", name: "عمّان", city: "Amman", country: "Jordan" },
  { slug: "tunis", name: "تونس", city: "Tunis", country: "Tunisia" },
  { slug: "algiers", name: "الجزائر", city: "Algiers", country: "Algeria" },
  { slug: "rabat", name: "الرباط", city: "Rabat", country: "Morocco" },
  { slug: "khartoum", name: "الخرطوم", city: "Khartoum", country: "Sudan" },
  { slug: "istanbul", name: "إسطنبول", city: "Istanbul", country: "Turkey" },
];

export default async function PrayerTimesPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  const { city } = await searchParams;
  const selected = cities.find((item) => item.slug === city) ?? DEFAULT_CITY;
  const data = await getPrayerTimes(selected.city, selected.country);

  return (
    <>
      <PageHead
        eyebrow="مواقيت الصلاة والتقويم"
        title="مواقيت الصلاة"
        lead="مواقيت الصلاة لكل مدينة بطريقة الحساب المحلية، مع التقويم الهجري."
        meta={
          data
            ? `${data.date.hijri.weekday_ar} · ${hijriLabel(data.date.hijri)}`
            : undefined
        }
      />

      <div className="page py-12 lg:py-16">
        <form className="flex flex-wrap items-center gap-3">
          <label htmlFor="city" className="text-[12px] text-muted">
            المدينة
          </label>
          <select
            id="city"
            name="city"
            defaultValue={selected.slug}
            className="h-11 rounded-xl border border-line bg-surface px-4 text-[13px] text-bone"
          >
            {cities.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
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

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {prayerOrder.map((key) => {
            const raw = data?.timings[key] ?? fallback.times[key];
            const time = String(raw).slice(0, 5);
            return (
              <div key={key} className="bg-ink px-5 py-7 text-center">
                <p className="text-[11px] text-faint">{PRAYER_LABELS[key]}</p>
                <p className="mt-3 font-display text-[26px] leading-none text-bone">
                  {toArabic(time)}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-[11px] text-faint">
          {selected.name} · {data ? "بيانات مباشرة" : "بيانات محفوظة"} ·{" "}
          {methodLabel(data?.method)}
        </p>
      </div>
    </>
  );
}
