import { sources as from } from "../sources";
import { estimate, measured, TOO_MANY_PIXELS, type GameJudgements } from "./record";

const ULTRA = "Ultra, no ray tracing or upscaling";
const HIGH = "High, no ray tracing or upscaling";

export const cyberpunk: GameJudgements = {
  cpu: {
    "r5-8600g": estimate(
      60,
      "A Ryzen 5 7600X, a close relative with a larger cache, stays well above 60 fps in this game.",
      from.wccftechCpu,
    ),
    "r5-9600x": estimate(
      60,
      "In a comparison of processors it stays well above 60 fps but short of 144 fps. The page does not name its settings.",
      from.wccftechCpu,
    ),
    "r9-9900x": estimate(
      60,
      "The faster 9950X stops short of 144 fps in the same comparison, so we don’t expect more from this one.",
      from.wccftechCpu,
    ),
    "r9-9950x": estimate(
      60,
      "In a comparison of processors it stays well above 60 fps but short of 144 fps. The page does not name its settings.",
      from.wccftechCpu,
    ),
    "r7-7800x3d": measured(
      190,
      "1080p",
      HIGH,
      from.geekawhat9950x3d,
      "GeForce RTX 4080 Super",
      "Another comparison, which does not name its settings, has it just short of 144 fps.",
    ),
    "r7-9800x3d": measured(223, "1080p", HIGH, from.geekawhat9950x3d, "GeForce RTX 4080 Super"),
  },
  gpu: {
    integrated: [
      estimate(0, "Reviews of this processor put it far below 60 fps, even at medium settings.", from.gigazine),
      estimate(0, TOO_MANY_PIXELS, from.gigazine),
      estimate(0, TOO_MANY_PIXELS, from.gigazine),
    ],
    rtx5060: [
      measured(109.4, "1080p", ULTRA, from.cyberpunk1080),
      measured(65.6, "1440p", ULTRA, from.cyberpunk1440),
      estimate(0, "It is far below 60 fps at Ultra. High settings would not close that gap.", from.cyberpunk4k),
    ],
    rx9060xt: [
      measured(115.8, "1080p", ULTRA, from.cyberpunk1080),
      measured(73.7, "1440p", ULTRA, from.cyberpunk1440),
      estimate(0, "It is far below 60 fps at Ultra. High settings would not close that gap.", from.cyberpunk4k),
    ],
    rx9070: [
      measured(160.9, "1080p", ULTRA, from.cyberpunk1080),
      measured(110.3, "1440p", ULTRA, from.cyberpunk1440),
      measured(68, "4K", HIGH, from.geekawhat9070),
    ],
    rx9070xt: [
      measured(190.2, "1080p", ULTRA, from.cyberpunk1080),
      measured(129.5, "1440p", ULTRA, from.cyberpunk1440),
      measured(79, "4K", HIGH, from.geekawhat9070xt),
    ],
    rtx5070ti: [
      measured(192.3, "1080p", ULTRA, from.cyberpunk1080),
      measured(125.9, "1440p", ULTRA, from.cyberpunk1440),
      measured(80, "4K", HIGH, from.geekawhat5070ti),
    ],
    rtx5080: [
      measured(220.3, "1080p", ULTRA, from.cyberpunk1080),
      measured(153.3, "1440p", ULTRA, from.cyberpunk1440),
      measured(91, "4K", HIGH, from.geekawhat5080),
    ],
  },
};
