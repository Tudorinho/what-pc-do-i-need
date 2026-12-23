import { sources as from } from "../sources";
import { estimate, type GameJudgements } from "./record";

const FAR_BEYOND =
  "A test with an RTX 4070 runs at more than twice 240 fps at 1440p, with a longer view than the default. The game asks little of a card like this.";
const FAR_BEYOND_4K =
  "4K has 2.25 times the pixels of 1440p. An RTX 4070’s result divided by that is well above 144 fps, and this card is at least as fast.";
const SLOWER_AT_4K = "It is slower than the RTX 4070 in the only careful test we found, which stops at 1440p.";

export const minecraft: GameJudgements = {
  cpu: {
    "r5-8600g": estimate(
      144,
      "A stand-in for the Ryzen 5 7600X runs far above 240 fps. This one has a smaller cache, which this game punishes.",
      from.nemez,
    ),
    "r5-9600x": estimate(240, "A stand-in for the older Ryzen 5 7600X already runs far above 240 fps.", from.nemez),
    "r9-9900x": estimate(240, "A stand-in for the older Ryzen 5 7600X already runs far above 240 fps.", from.nemez),
    "r9-9950x": estimate(240, "A stand-in for the older Ryzen 5 7600X already runs far above 240 fps.", from.nemez),
    "r7-7800x3d": estimate(240, "A stand-in for the older Ryzen 5 7600X already runs far above 240 fps.", from.nemez),
    "r7-9800x3d": estimate(
      240,
      "A careful test on a personal site runs at more than twice 240 fps with this processor.",
      from.nemez,
    ),
  },
  gpu: {
    integrated: [
      estimate(
        60,
        "A guide has the older, slower graphics of a Ryzen 7 5700G at 60 fps or more. The game’s makers recommend a separate card, so treat this as the lower limit.",
        from.goodAtheist,
        from.minecraftWiki,
      ),
      estimate(0, "We found nothing that shows 60 fps above 1080p on built-in graphics.", from.minecraftWiki),
      estimate(0, "We found nothing that shows 60 fps above 1080p on built-in graphics.", from.minecraftWiki),
    ],
    rtx5060: [
      estimate(240, FAR_BEYOND, from.nemez),
      estimate(240, FAR_BEYOND, from.nemez),
      estimate(60, SLOWER_AT_4K, from.nemez),
    ],
    rx9060xt: [
      estimate(240, FAR_BEYOND, from.nemez),
      estimate(240, FAR_BEYOND, from.nemez),
      estimate(60, SLOWER_AT_4K, from.nemez),
    ],
    ...Object.fromEntries(
      ["rx9070", "rx9070xt", "rtx5070ti", "rtx5080"].map((id) => [
        id,
        [
          estimate(240, FAR_BEYOND, from.nemez),
          estimate(240, FAR_BEYOND, from.nemez),
          estimate(144, FAR_BEYOND_4K, from.nemez),
        ] as const,
      ]),
    ),
  },
};
