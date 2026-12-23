import { sources as from } from "../sources";
import { estimate, measured, type GameJudgements } from "./record";

const HIGH = "High";

export const apex: GameJudgements = {
  cpu: {
    "r5-8600g": estimate(
      144,
      "A Ryzen 5 7600, a close relative with a larger cache, runs far above 144 fps at 1440p and High.",
      from.geekawhatCpus,
    ),
    "r5-9600x": estimate(
      240,
      "It passes 240 fps with room to spare at 1440p and High. The test does not name its graphics card.",
      from.geekawhatCpus,
    ),
    "r9-9900x": estimate(
      240,
      "The 9600X and the 9950X, from the same family, both pass 240 fps at 1440p and High.",
      from.geekawhatCpus,
      from.geekawhat9950x3d,
    ),
    "r9-9950x": estimate(
      240,
      "It passes 240 fps at 1440p and High. The page does not say which graphics card that chart used.",
      from.geekawhat9950x3d,
    ),
    "r7-7800x3d": estimate(
      240,
      "The slower 9600X already passes 240 fps with room to spare at 1440p and High.",
      from.geekawhatCpus,
    ),
    "r7-9800x3d": measured(299.6, "1080p", HIGH, from.geekawhat9060xt, "Radeon RX 9060 XT"),
  },
  gpu: {
    integrated: [
      estimate(
        0,
        "We found no test. The makers recommend a separate graphics card, so we don’t count on built-in graphics.",
        from.steamApex,
      ),
      estimate(0, "We found no test, and we don’t count on it at 1080p either.", from.steamApex),
      estimate(0, "We found no test, and we don’t count on it at 1080p either.", from.steamApex),
    ],
    rtx5060: [
      measured(281, "1080p", HIGH, from.geekawhat9060xt),
      measured(210.7, "1440p", HIGH, from.geekawhat9060xt),
      estimate(
        60,
        "4K has 2.25 times the pixels of 1440p. Its 1440p result divided by that is still well above 60 fps.",
        from.geekawhat9060xt,
      ),
    ],
    rx9060xt: [
      measured(299.6, "1080p", HIGH, from.geekawhat9060xt),
      measured(233.9, "1440p", HIGH, from.geekawhat9060xt),
      estimate(
        60,
        "4K has 2.25 times the pixels of 1440p. Its 1440p result divided by that is still well above 60 fps.",
        from.geekawhat9060xt,
      ),
    ],
    rx9070: [
      measured(299.6, "1080p", HIGH, from.geekawhat9060xt),
      measured(297, "1440p", HIGH, from.geekawhat9060xt),
      estimate(
        144,
        "A tool that works out results from other tests puts it well above 144 fps at 4K and High.",
        from.geekawhatCompare,
      ),
    ],
    rx9070xt: [
      measured(296, "1440p", HIGH, from.geekawhat9070xt),
      measured(296, "1440p", HIGH, from.geekawhat9070xt),
      estimate(
        144,
        "A tool that works out results from other tests puts it right at 240 fps at 4K, too close to promise.",
        from.geekawhatCompare,
      ),
    ],
    rtx5070ti: [
      measured(298, "1440p", HIGH, from.geekawhat5070ti),
      measured(298, "1440p", HIGH, from.geekawhat5070ti),
      estimate(
        144,
        "A tool that works out results from other tests puts it just above 240 fps at 4K, too close to promise.",
        from.geekawhatCompare,
      ),
    ],
    rtx5080: [
      measured(266, "4K", HIGH, from.geekawhat5080),
      measured(266, "4K", HIGH, from.geekawhat5080),
      measured(266, "4K", HIGH, from.geekawhat5080),
    ],
  },
};
