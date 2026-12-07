import { ArchMark } from "@/components/ui/arch-mark";
import { MenuIcon, SearchIcon } from "@/components/ui/icons";
import { nav } from "@/constants/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="page flex h-[76px] items-center gap-8">
        <a href="/" className="flex shrink-0 items-center gap-3">
          <ArchMark className="h-[23px] w-[19px] text-rubric" />
          <span className="font-display text-[27px] leading-none">رواق</span>
          <span className="mt-[3px] hidden text-[10.5px] text-faint xl:block">
            موسوعة إسلامية
          </span>
        </a>

        <nav className="hidden flex-1 items-center justify-center gap-9 text-[13.5px] text-muted lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-bone"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-3">
          <a
            href="/search"
            className="hidden h-10 items-center gap-2.5 rounded-full border border-line px-4 text-[12.5px] text-muted transition-colors hover:border-bone/25 hover:text-bone sm:flex"
          >
            <SearchIcon className="h-[14px] w-[14px]" />
            ابحث في الموسوعة
          </a>
          <a
            href="/search"
            aria-label="بحث"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:text-bone sm:hidden"
          >
            <SearchIcon className="h-[16px] w-[16px]" />
          </a>
          <button
            type="button"
            aria-label="القائمة"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted lg:hidden"
          >
            <MenuIcon className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
