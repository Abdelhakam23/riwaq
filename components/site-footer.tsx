import { ArchMark } from "@/components/ui/arch-mark";
import { footerColumns } from "@/constants/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.7fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <ArchMark className="h-[21px] w-[17px] text-rubric" />
              <span className="font-display text-[24px] leading-none">رواق</span>
            </div>
            <p className="mt-5 max-w-[30ch] text-[12px] leading-[2] text-faint">
              الرِّواق: سقيفةٌ على أعمدة، يُجلس تحتها للعلم. وهذه مكتبته.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-[11px] text-faint">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[12.5px] text-muted transition-colors hover:text-bone"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[11px] text-faint">
          <p>© ٢٠٢٦ رواق — جميع الحقوق محفوظة</p>
          <p>بلا إعلانات، وبلا تتبّع.</p>
        </div>
      </div>
    </footer>
  );
}
