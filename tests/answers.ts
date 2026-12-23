import { gameIds, resolutions, targets } from "../src/data/games";
import type { Answers, Extra } from "../src/data/types";

const extras: Extra[] = ["none", "quiet", "looks", "small"];

/** Every complete set of answers the survey can give. */
export const everyAnswer: Answers[] = extras.flatMap((extra): Answers[] => [
  ...gameIds.flatMap((game) =>
    targets.flatMap((fps) => resolutions.map((res): Answers => ({ use: "games", game, fps, res, extra }))),
  ),
  { use: "films", room: "desk", extra },
  ...(extra === "small" ? [] : [{ use: "films", room: "tv", extra } satisfies Answers]),
  ...(["photo", "music", "video", "3d"] as const).map((work): Answers => ({ use: "create", work, extra })),
]);

export const describeAnswers = (answers: Answers) => Object.values(answers).join(", ");
