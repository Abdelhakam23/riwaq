import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { collections } from "@/constants/content";
import { readCollection } from "@/lib/data";
import { toArabic } from "@/lib/arabic";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const info = collections.find((item) => item.slug === collection);
  if (!info) notFound();
  const items = readCollection(collection);

  return (
    <>
      <PageHead
        eyebrow="موسوعة الحديث"
        title={info.name}
        lead={info.note}
        meta={`${toArabic(items.length)} حديثًا`}
      />

      <div className="page py-10 lg:py-14">
        <div className="mx-auto max-w-[860px]">
          {items.map((item) => (
            <article key={item.id} className="border-b border-line py-8">
              <p className="text-[11px] text-faint">
                {item.book}
                {item.number ? ` · الحديث ${toArabic(item.number)}` : ""}
              </p>
              <p className="mt-4 font-display text-[22px] leading-[2.1] text-bone lg:text-[26px]">
                {item.arabic}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-faint">
                <span>عن {item.narrator}</span>
                <span className="text-rubric/80">{item.grade}</span>
                <span>{item.reference}</span>
              </div>
            </article>
          ))}

          {items.length === 0 ? (
            <p className="py-10 text-[13px] text-muted">لا توجد أحاديث في هذه المجموعة بعد.</p>
          ) : null}

          <Link href="/hadith" className="mt-10 inline-flex text-[12px] text-muted hover:text-bone">
            → كل المجموعات
          </Link>
        </div>
      </div>
    </>
  );
}
