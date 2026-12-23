import type { Answers } from "./types";

/** Ready-made answers. They go through the same engine as the survey, so they can never disagree with it. */
export const presets: { title: string; answers: Answers }[] = [
  {
    title: "Minecraft and homework",
    answers: { use: "games", game: "minecraft", fps: 60, res: "1080p", extra: "none" },
  },
  { title: "Films on the sofa", answers: { use: "films", room: "tv", extra: "quiet" } },
  { title: "Making beats", answers: { use: "create", work: "music", extra: "quiet" } },
  { title: "Apex at 240 fps", answers: { use: "games", game: "apex", fps: 240, res: "1080p", extra: "none" } },
  { title: "Fortnite at 240 fps", answers: { use: "games", game: "fortnite", fps: 240, res: "1080p", extra: "looks" } },
  { title: "Editing videos", answers: { use: "create", work: "video", extra: "quiet" } },
  { title: "Cyberpunk in 4K", answers: { use: "games", game: "cyberpunk", fps: 60, res: "4K", extra: "looks" } },
  {
    title: "Cyberpunk at 144 fps, 1440p",
    answers: { use: "games", game: "cyberpunk", fps: 144, res: "1440p", extra: "none" },
  },
];
