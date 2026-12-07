import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "رواق — موسوعة إسلامية شاملة",
  description:
    "القرآن وتفسيره، وموسوعة الحديث، والأذكار والأدعية، ومواقيت الصلاة والتقويم الهجري، وأسماء الله الحسنى، والسيرة وقصص الأنبياء، في مكتبة واحدة.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
