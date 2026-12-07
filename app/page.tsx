import { AdhkarSeerah } from "@/components/adhkar-seerah";
import { ClosingVerse } from "@/components/closing-verse";
import { HadithSpread } from "@/components/hadith-spread";
import { Hero } from "@/components/hero";
import { NamesBand } from "@/components/names-band";
import { PrayerBar } from "@/components/prayer-bar";
import { SectionsIndex } from "@/components/sections-index";

export default function Home() {
  return (
    <>
      <Hero />
      <PrayerBar />
      <SectionsIndex />
      <HadithSpread />
      <NamesBand />
      <AdhkarSeerah />
      <ClosingVerse />
    </>
  );
}
