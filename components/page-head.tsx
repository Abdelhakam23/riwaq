export function PageHead({
  eyebrow,
  title,
  lead,
  meta,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  meta?: string;
}) {
  return (
    <div className="border-b border-line">
      <div className="page py-12 lg:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
          <h1 className="font-display text-[32px] leading-[1.4] lg:text-[44px]">
            {title}
          </h1>
          {meta ? <p className="text-[11px] text-faint">{meta}</p> : null}
        </div>
        {lead ? (
          <p className="mt-4 max-w-[62ch] text-[13px] leading-[2] text-muted">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
