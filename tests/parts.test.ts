import { describe, expect, test } from "vitest";
import { parts } from "../src/data/parts";

const all = Object.values(parts).flat();
const isDay = (day: string) => /^\d{4}-\d\d-\d\d$/.test(day) && !Number.isNaN(Date.parse(day));

describe("parts", () => {
  test("every id is used once", () => {
    expect(new Set(all.map((part) => part.id)).size).toBe(all.length);
  });

  test.each(all.map((part) => [part.id, part] as const))("%s has a price, a date and its links", (_, part) => {
    expect(part.price.lei).toBeGreaterThan(0);
    expect(part.price.url).toMatch(/^https:\/\/www\.emag\.ro\/.+\/pd\/\w+\/$/);
    expect(isDay(part.price.read)).toBe(true);
    expect(Date.parse(part.price.read)).toBeLessThanOrEqual(Date.now());
    expect(part.specs).toMatch(/^https:\/\//);
    if (part.price.euro) expect(part.price.euro.url).toMatch(/^https:\/\/www\.alternate\.de\//);
  });

  test("no two processors or graphics cards are equally strong", () => {
    for (const list of [parts.cpu, parts.gpu]) {
      expect(new Set(list.map((part) => part.rank)).size).toBe(list.length);
    }
  });

  test("a small PC can also be quiet or good-looking", () => {
    for (const tag of ["quiet", "looks"] as const) {
      const cases = parts.case.filter((box) => box.small && box.tags.includes(tag));
      expect(cases.length, tag).toBeGreaterThan(0);
      expect(cases.some((box) => parts.cooler.some((c) => c.quiet && c.heightMm <= box.coolerMm))).toBe(true);
    }
  });

  test("there is memory and storage of every size the rules ask for", () => {
    expect(new Set(parts.ram.map((kit) => kit.gb))).toEqual(new Set([16, 32, 64]));
    expect(new Set(parts.ssd.map((ssd) => ssd.tb))).toEqual(new Set([1, 2]));
  });
});
