const inLei = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
const inEuro = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
const asDay = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const lei = (amount: number) => `${inLei.format(amount)} lei`;
export const euro = (amount: number) => `€${inEuro.format(amount)}`;
/** "23 December 2026" from "2026-12-23". */
export const day = (date: string) => asDay.format(new Date(date));

/** Splits "GeForce RTX 5060 8 GB (Gigabyte Windforce Max)" and keeps numbers next to their units. */
export function partName(name: string): { short: string; maker: string } {
  const [, short, maker = ""] = name.replace(/(\d) (GB|TB|W)\b/g, "$1\u00a0$2").match(/^(.*?)(?: \((.+)\))?$/)!;
  return { short, maker };
}
