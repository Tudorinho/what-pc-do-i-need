import { describe, expect, test } from "vitest";
import { gameIds, resolutions, targets } from "../src/data/games";
import { cpuJudgement, gpuJudgement } from "../src/data/judgements";
import { parts } from "../src/data/parts";
import { chooseForGame, type Goal } from "../src/engine/choose";

const goals: Goal[] = gameIds.flatMap((game) =>
  targets.flatMap((fps) => resolutions.map((resolution) => ({ game, fps, resolution }))),
);
const cost = (choice: ReturnType<typeof chooseForGame>) => choice.cpu.price.lei + (choice.gpu?.price.lei ?? 0);
const named = (goal: Goal) => `${goal.game} at ${goal.fps} fps, ${goal.resolution}`;

describe("choosing a processor and a graphics card", () => {
  test("Minecraft at 60 fps needs no graphics card", () => {
    const choice = chooseForGame({ game: "minecraft", fps: 60, resolution: "1080p" });
    expect(choice.gpu).toBeNull();
    expect(choice.cpu.graphics).toBe("strong");
  });

  test("Fortnite at 240 fps needs a stronger processor than at 60 fps", () => {
    const slow = chooseForGame({ game: "fortnite", fps: 60, resolution: "1080p" });
    const fast = chooseForGame({ game: "fortnite", fps: 240, resolution: "1080p" });
    expect(fast.cpu.rank).toBeGreaterThan(slow.cpu.rank);
  });

  test("a frame rate out of reach falls back to the next one down", () => {
    const choice = chooseForGame({ game: "cyberpunk", fps: 240, resolution: "4K" });
    expect(choice.missed).toBe(true);
    expect(choice.reached).toEqual({ game: "cyberpunk", fps: 60, resolution: "4K" });
  });

  test.each(goals.map((goal) => [named(goal), goal] as const))("%s: nothing cheaper would do", (_, goal) => {
    const choice = chooseForGame(goal);
    const { game, fps, resolution } = choice.reached;
    expect(choice.missed).toBe(fps !== goal.fps || resolution !== goal.resolution);
    expect(cpuJudgement(game, choice.cpu.id).reaches).toBeGreaterThanOrEqual(fps);
    expect(gpuJudgement(game, choice.gpu?.id ?? "integrated", resolution).reaches).toBeGreaterThanOrEqual(fps);

    const good = parts.cpu
      .filter((cpu) => cpuJudgement(game, cpu.id).reaches >= fps)
      .flatMap((cpu) => [
        ...parts.gpu
          .filter((gpu) => gpuJudgement(game, gpu.id, resolution).reaches >= fps)
          .map((gpu) => cpu.price.lei + gpu.price.lei),
        ...(cpu.graphics === "strong" && gpuJudgement(game, "integrated", resolution).reaches >= fps
          ? [cpu.price.lei]
          : []),
      ]);
    expect(cost(choice)).toBe(Math.min(...good));
  });

  test("asking for less never costs more", () => {
    for (const goal of goals) {
      const choice = chooseForGame(goal);
      if (choice.missed) continue;
      for (const lower of goals) {
        const easier =
          lower.game === goal.game &&
          lower.fps <= goal.fps &&
          resolutions.indexOf(lower.resolution) <= resolutions.indexOf(goal.resolution);
        if (easier) expect(cost(chooseForGame(lower)), named(lower)).toBeLessThanOrEqual(cost(choice));
      }
    }
  });

  test("the overall label is only as good as the weaker of the two", () => {
    for (const goal of goals) {
      const { label, cpuBasis, gpuBasis } = chooseForGame(goal);
      const both = cpuBasis.label === "Measured" && gpuBasis.label === "Measured";
      expect(label, named(goal)).toBe(both ? "Measured" : "Estimate");
    }
  });
});
