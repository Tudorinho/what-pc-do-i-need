import { expect, test } from "vitest";
import { gameIds } from "../src/data/games";
import { sourcesFor } from "../src/data/judgements";
import { presets } from "../src/data/presets";
import { recommend } from "../src/engine/recommend";

test("the eight recommended builds are eight different PCs", () => {
  const lists = presets.map(({ answers }) =>
    recommend(answers)
      .parts.map(({ part }) => part.id)
      .join(),
  );
  expect(lists).toHaveLength(8);
  expect(new Set(lists).size).toBe(8);
});

test("a recommended build reaches what its title promises", () => {
  for (const { title, answers } of presets) expect(recommend(answers).missed, title).toBeNull();
});

test("every game lists the pages behind it once, measured ones first", () => {
  for (const game of gameIds) {
    const list = sourcesFor(game);
    expect(list.length, game).toBeGreaterThan(0);
    expect(new Set(list.map(({ source }) => source.url)).size).toBe(list.length);
    expect(list.map(({ label }) => label)).toEqual([...list.map(({ label }) => label)].sort().reverse());
  }
  expect(sourcesFor("cyberpunk")[0].label).toBe("Measured");
});
