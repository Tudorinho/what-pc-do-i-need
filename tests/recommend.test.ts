import { describe, expect, test } from "vitest";
import { recommend, type Build } from "../src/engine/recommend";
import type { AnyPart, Slot } from "../src/data/types";
import { describeAnswers, everyAnswer } from "./answers";

const find = <S extends Slot>(build: Build, slot: S) =>
  build.parts.find(({ part }) => part.slot === slot)?.part as Extract<AnyPart, { slot: S }> | undefined;
const exact = (build: Build) => build.parts.reduce((sum, { part }) => sum + part.price.lei, 0);

describe("every answer gives a whole PC", () => {
  test.each(everyAnswer.map((answers) => [describeAnswers(answers), answers] as const))("%s", (_, answers) => {
    const build = recommend(answers);
    const slots = build.parts.map(({ part }) => part.slot);
    expect(slots.filter((slot) => slot !== "gpu")).toEqual(["cpu", "ram", "board", "ssd", "cooler", "psu", "case"]);

    const [cpu, gpu, board, cooler, psu, box] = [
      find(build, "cpu")!,
      find(build, "gpu"),
      find(build, "board")!,
      find(build, "cooler")!,
      find(build, "psu")!,
      find(build, "case")!,
    ];
    expect(board.socket).toBe(cpu.socket);
    expect(psu.watts).toBeGreaterThanOrEqual(Math.max(gpu?.psuWatts ?? 0, 1.5 * (cpu.watts + (gpu?.watts ?? 0))));
    expect(cooler.maxWatts).toBeGreaterThanOrEqual(cpu.watts);
    expect(box.sizes).toContain(board.size);
    expect(box.coolerMm).toBeGreaterThanOrEqual(cooler.heightMm);
    expect(box.psuMm).toBeGreaterThanOrEqual(psu.lengthMm);
    expect(box.gpuMm).toBeGreaterThanOrEqual(gpu?.lengthMm ?? 0);

    for (const { reason } of build.parts) expect(reason.length).toBeGreaterThan(15);
    expect(build.total % 50).toBe(0);
    expect(Math.abs(build.total - exact(build))).toBeLessThanOrEqual(25);
    expect(build.oldestPrice).toMatch(/^\d{4}-\d\d-\d\d$/);
  });

  test("taste never changes what the PC can do", () => {
    const engine = (answers: (typeof everyAnswer)[number]) => {
      const build = recommend(answers);
      return [find(build, "cpu")!.id, find(build, "gpu")?.id];
    };
    for (const answers of everyAnswer) expect(engine(answers)).toEqual(engine({ ...answers, extra: "none" }));
  });
});

describe("what the result says", () => {
  test("a goal out of reach is named, and the title keeps to what the PC does", () => {
    const build = recommend({ use: "games", game: "cyberpunk", fps: 240, res: "4K", extra: "none" });
    expect(build.title).toBe("A PC for Cyberpunk 2077 at 60 fps, 4K");
    expect(build.missed).toContain("240 fps");
    expect(build.screen).toBeNull();
  });

  test("a high frame rate comes with the screen it needs", () => {
    const build = recommend({ use: "games", game: "apex", fps: 240, res: "1080p", extra: "none" });
    expect(build.missed).toBeNull();
    expect(build.screen).toContain("240 Hz");
  });

  test("films make no claim about speed, so there is no label", () => {
    const build = recommend({ use: "films", room: "tv", extra: "none" });
    expect(build.label).toBeNull();
    expect(build.evidence).toEqual([]);
    expect(find(build, "case")!.small).toBe(true);
    expect(build.upgrade.lei).toBeNull();
  });

  test("the upgrade is the next thing that costs more, and names its price", () => {
    const build = recommend({ use: "games", game: "apex", fps: 144, res: "1080p", extra: "none" });
    expect(build.also).toContain("1440p");
    expect(build.upgrade.text).toContain("4K");
    expect(build.upgrade.lei).toBeGreaterThan(0);
  });

  test("at the end of the list there is nothing left to sell", () => {
    const build = recommend({ use: "games", game: "cyberpunk", fps: 60, res: "4K", extra: "none" });
    expect(build.upgrade).toEqual({ text: "This is as far as the parts on our list go.", lei: null });
  });

  test("each kind of work names its first upgrade", () => {
    for (const work of ["photo", "music", "video", "3d"] as const) {
      const build = recommend({ use: "create", work, extra: "none" });
      expect(build.label).toBe("Estimate");
      expect(build.upgrade.lei, work).toBeGreaterThan(0);
    }
  });

  test("nothing is left to sell only when no harder goal is in reach", () => {
    const end = "This is as far as the parts on our list go.";
    const order = ["1080p", "1440p", "4K"];
    const gaming = everyAnswer.flatMap((answers) =>
      answers.use === "games" && answers.extra === "none" ? [{ answers, build: recommend(answers) }] : [],
    );
    for (const { answers, build } of gaming) {
      if (build.missed || build.upgrade.text !== end) continue;
      const dearer = gaming.filter(
        (other) =>
          other.answers.game === answers.game &&
          !other.build.missed &&
          other.answers.fps >= answers.fps &&
          order.indexOf(other.answers.res) >= order.indexOf(answers.res) &&
          other.build.total > build.total,
      );
      expect(
        dearer.map((other) => describeAnswers(other.answers)),
        describeAnswers(answers),
      ).toEqual([]);
    }
  });

  test("the upgrade names everything its price pays for", () => {
    const { upgrade } = recommend({ use: "games", game: "minecraft", fps: 60, res: "1080p", extra: "none" });
    expect(upgrade.text).toContain("Ryzen 5 9600X, GeForce RTX 5060 8 GB and 32 GB of memory");
  });

  test("only the furthest free goals are listed, in one readable sentence", () => {
    const { also } = recommend({ use: "games", game: "apex", fps: 60, res: "1080p", extra: "none" });
    expect(also).toBe("The same parts should also manage 60 fps at 4K, 144 fps at 1440p and 240 fps at 1080p.");
  });

  test("titles say what people do, not only what they make", () => {
    expect(recommend({ use: "create", work: "photo", extra: "none" }).title).toBe("A PC for editing photos");
  });
});
