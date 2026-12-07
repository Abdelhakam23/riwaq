import { PinIcon } from "@/components/ui/icons";
import { toArabic } from "@/lib/arabic";
import { getPrayerTimes } from "@/lib/api";
import {
  DEFAULT_CITY,
  PRAYER_LABELS,
  cairoClock,
  hijriLabel,
  methodLabel,
  prayerOrder,
  remainingLabel,
  toMinutes,
  type PrayerTimes,
} from "@/lib/prayer";
import fallback from "@/data/prayer-times.json";

export async function PrayerBar() {
  const data = await getPrayerTimes(DEFAULT_CITY.city, DEFAULT_CITY.country);
  const times = (data?.timings ?? fallback.times) as PrayerTimes;
  const now = cairoClock();
  const minutes = prayerOrder.map((key) => toMinutes(times[key]));

  const passed = minutes.filter((value) => value <= now).length - 1;
  const from = Math.max(passed, 0);
  const to = Math.min(from + 1, minutes.length - 1);
  const span = minutes[to] - minutes[from] || 1;
  const fraction = Math.min(Math.max((now - minutes[from]) / span, 0), 1);
  const position = ((from + fraction + 0.5) / prayerOrder.length) * 100;
  const nextIndex = Math.min(from + 1, minutes.length - 1);
  const nextKey = prayerOrder[nextIndex];

  return (
    <section id="prayer" className="border-b border-line bg-surface/50">
      <div className="page py-7 lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-[13px] text-bone">
              <PinIcon className="h-[15px] w-[15px] text-faint" />
              {DEFAULT_CITY.name}
            </p>
            {data ? (
              <p className="mt-2 text-[11px] text-faint">
                {data.date.hijri.weekday_ar} · {hijriLabel(data.date.hijri)}
              </p>
            ) : null}
          </div>
          <div className="flex items-center gap-5 text-[11px] text-faint">
            <span>{methodLabel(data?.method)}</span>
            <a href="#prayer" className="transition-colors hover:text-bone">
              تغيير المدينة
            </a>
          </div>
        </div>

        <div className="relative mt-9">
          <div
            aria-hidden
            className="absolute inset-x-0 top-[8px] hidden h-px bg-line sm:block"
          />
          <div
            aria-hidden
            className="absolute top-[8px] hidden h-px bg-rubric/35 sm:block"
            style={{ width: `${position}%`, insetInlineStart: 0 }}
          />
          <div
            aria-hidden
            className="absolute top-[5px] hidden h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-rubric shadow-[0_0_14px_3px_rgba(200,106,69,0.35)] sm:block"
            style={{ insetInlineStart: `${position}%` }}
          />

          <div className="grid grid-cols-3 gap-y-8 sm:grid-cols-6">
            {prayerOrder.map((key) => {
              const active = key === nextKey;
              return (
                <div key={key} className="text-center">
                  <span
                    className={`mx-auto mt-1 hidden h-[7px] w-[7px] rounded-full sm:block ${
                      active ? "bg-rubric" : "bg-[#3B403A]"
                    }`}
                  />
                  <p
                    className={`text-[11px] sm:mt-4 ${
                      active ? "text-rubric" : "text-faint"
                    }`}
                  >
                    {PRAYER_LABELS[key]}
                  </p>
                  <p
                    className={`mt-1.5 font-display text-[19px] leading-none ${
                      active ? "text-bone" : "text-muted"
                    }`}
                  >
                    {toArabic(times[key])}
                  </p>
                  <p className="mt-2 h-[12px] text-[10px] text-rubric/75">
                    {active
                      ? remainingLabel(
                          (minutes[nextIndex] - now + 1440) % 1440,
                        )
                      : ""}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
