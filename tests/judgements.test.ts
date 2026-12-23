import { describe, expect, test } from "vitest";
import { gameIds, resolutions, targets } from "../src/data/games";
import { cpuJudgement, gpuJudgement } from "../src/data/judgements";
import { parts } from "../src/data/parts";
import type { Judgement, Resolution } from "../src/data/types";

const strongest = <T extends { rank: number }>(list: T[]) => [...list].sort((a, b) => a.rank - b.rank);
const cpus = strongest(parts.cpu).map((cpu) => cpu.id);
const gpus = ["integrated", ...strongest(parts.gpu).map((gpu) => gpu.id)];

interface Row {
  name: string;
  judged: Judgement;
  resolution: Resolution | null;
}
const rows: Row[] = gameIds.flatMap((game) => [
  ...cpus.map((id) => ({ name: `${game} ${id}`, judged: cpuJudgement(game, id), resolution: null })),
  ...gpus.flatMap((id) =>
    resolutions.map((resolution) => ({
      name: `${game} ${id} ${resolution}`,
      judged: gpuJudgement(game, id, resolution),
      resolution,
    })),
  ),
]);

const highestTarget = (fps: number) => targets.filter((target) => target <= fps).at(-1) ?? 0;

describe("judgements", () => {
  test("asking about a part nobody judged is an error, not a guess", () => {
    expect(() => cpuJudgement("apex", "pentium")).toThrow("pentium");
    expect(() => gpuJudgement("apex", "voodoo", "1080p")).toThrow("voodoo");
  });

  test.each(rows)("$name rests on something", ({ judged: { reaches, basis }, resolution }) => {
    if (basis.label === "Measured") {
      expect(highestTarget(basis.fps)).toBe(reaches);
      expect(basis.bench).not.toBe("");
      if (resolution)
        expect(resolutions.indexOf(basis.resolution)).toBeGreaterThanOrEqual(resolutions.indexOf(resolution));
    } else {
      expect(basis).not.toHaveProperty("fps");
      expect(basis.why.length).toBeGreaterThan(20);
      // Numbers belong to the sources. An estimate may only repeat the targets the survey asks about.
      const numbers = [...basis.why.matchAll(/(\d+) fps/g)].map((match) => Number(match[1]));
      expect(targets).toEqual(expect.arrayContaining(numbers));
      expect(basis.sources.length).toBeGreaterThan(0);
    }
    for (const source of basis.label === "Measured" ? [basis.source] : basis.sources) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.read).toMatch(/^\d{4}-\d\d-\d\d$/);
    }
  });

  test.each(gameIds)("in %s a stronger part never does worse", (game) => {
    const never = (values: number[]) => expect(values).toEqual([...values].sort((a, b) => a - b));
    never(cpus.map((id) => cpuJudgement(game, id).reaches));
    for (const resolution of resolutions) never(gpus.map((id) => gpuJudgement(game, id, resolution).reaches));
  });

  test.each(gameIds)("in %s more pixels never help", (game) => {
    for (const id of gpus) {
      const values = resolutions.map((resolution) => gpuJudgement(game, id, resolution).reaches);
      expect(values, id).toEqual([...values].sort((a, b) => b - a));
    }
  });
});
