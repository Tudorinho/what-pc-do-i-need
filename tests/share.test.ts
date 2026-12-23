import { expect, test } from "vitest";
import { recommend } from "../src/engine/recommend";
import { partsAsText } from "../src/result/share";

test("the copied list has every part with its price and link, and the total", () => {
  const build = recommend({ use: "games", game: "apex", fps: 240, res: "1080p", extra: "none" });
  const text = partsAsText(build);
  for (const { part } of build.parts) {
    expect(text).toContain(part.name);
    expect(text).toContain(part.price.url);
  }
  expect(text.split("\n")[0]).toBe("A PC for Apex Legends at 240 fps, 1080p");
  expect(text).toContain("About 9,500 lei in all");
});
