import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("the page has a place for the app and a language", () => {
  const page = readFileSync("index.html", "utf8");
  expect(page).toContain('<html lang="en">');
  expect(page).toContain('<div id="app"></div>');
});
