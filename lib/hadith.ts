import { narratorNames } from "@/constants/content";

const normalize = (value: string) =>
  value
    .replace(/^(narrated|it was narrated that|it was narrated from|on the authority of)\s+/i, "")
    .split(/\(|,| said| reported| narrated| that|:/)[0]
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2018\u2019`']/g, "")
    .replace(/\bB\.\s*/gi, "bin ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

export const readNarrator = (value: string) => {
  const original = value.replace(/^Narrated\s+/i, "").replace(/:$/, "").trim();
  if (!original) return null;
  const arabic = narratorNames[normalize(value)];
  return arabic ? { text: arabic, mapped: true } : { text: original, mapped: false };
};
