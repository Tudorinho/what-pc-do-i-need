import { expect, test } from "vitest";
import { day, partName } from "../src/format";

test("a part's name splits into what it is and who made it", () => {
  expect(partName("GeForce RTX 5060 8 GB (Gigabyte Windforce Max)")).toEqual({
    short: "GeForce RTX 5060 8\u00a0GB",
    maker: "Gigabyte Windforce Max",
  });
  expect(partName("Ryzen 5 9600X")).toEqual({ short: "Ryzen 5 9600X", maker: "" });
});

test("a day reads the same in every time zone", () => {
  expect(day("2026-12-23")).toBe("23 December 2026");
});
