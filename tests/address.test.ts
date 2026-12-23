import { describe, expect, test } from "vitest";
import { nextQuestion, questionsFor, withAnswer, withoutLast } from "../src/survey/questions";
import { parseAnswers, toQuery } from "../src/survey/address";
import { describeAnswers, everyAnswer } from "./answers";

describe("answers in the address", () => {
  test.each(everyAnswer.map((answers) => [describeAnswers(answers), answers] as const))("%s survives", (_, answers) => {
    const read = parseAnswers(toQuery(answers));
    expect(read).toEqual(answers);
    expect(nextQuestion(read)).toBeNull();
  });

  test("an unknown game asks for the game again", () => {
    const read = parseAnswers({ use: "games", game: "tetris", fps: "240", res: "1080p", extra: "none" });
    expect(read).toEqual({ use: "games" });
    expect(nextQuestion(read)).toBe("game");
  });

  test("answers after a missing one are dropped", () => {
    expect(parseAnswers({ use: "games", res: "4K" })).toEqual({ use: "games" });
    expect(parseAnswers({ game: "apex" })).toEqual({});
  });

  test("a repeated or empty value is not an answer", () => {
    expect(parseAnswers({ use: ["games", "films"] })).toEqual({});
    expect(parseAnswers({ use: null })).toEqual({});
  });
});

describe("moving through the survey", () => {
  test("changing what the PC is for forgets the rest", () => {
    const games = parseAnswers({ use: "games", game: "apex", fps: "240", res: "1080p", extra: "none" });
    expect(withAnswer(games, "use", "films")).toEqual({ use: "films" });
  });

  test("a PC under the TV is small already, so small is not offered", () => {
    const offered = questionsFor({ use: "films", room: "tv" }).at(-1)!;
    expect(offered.options.map((option) => option.value)).toEqual(["none", "quiet", "looks"]);
    expect(nextQuestion(parseAnswers({ use: "films", room: "tv", extra: "small" }))).toBe("extra");
  });

  test("going back removes one answer", () => {
    expect(withoutLast({ use: "games", game: "apex" })).toEqual({ use: "games" });
    expect(withoutLast({})).toEqual({});
  });

  test("no path is longer than five questions", () => {
    for (const answers of everyAnswer) expect(questionsFor(answers).length).toBeLessThanOrEqual(5);
  });
});
