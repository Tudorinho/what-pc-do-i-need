import { sources as from } from "../sources";
import { estimate, measured, TOO_MANY_PIXELS, type GameJudgements } from "./record";

const COMPETITIVE = "Competitive: low textures, no shadows";
const FOUR_TIMES = "4K has four times the pixels of 1080p. Its 1080p result divided by four is still above 60 fps.";

export const fortnite: GameJudgements = {
  cpu: {
    "r5-8600g": estimate(
      144,
      "A Ryzen 5 7600, a close relative with a larger cache, runs far above 144 fps but misses 240 fps.",
      from.geekawhatCpus,
    ),
    "r5-9600x": estimate(
      144,
      "One test puts it just above 240 fps, too close to promise. It has plenty of room at 144 fps.",
      from.geekawhatCpus,
    ),
    "r9-9900x": estimate(
      144,
      "It is a 9600X with more cores, and that one is too close to 240 fps to promise it.",
      from.geekawhatCpus,
    ),
    "r9-9950x": estimate(
      144,
      "It is a 9600X with more cores, and that one is too close to 240 fps to promise it.",
      from.geekawhatCpus,
    ),
    "r7-7800x3d": estimate(
      240,
      "The 9800X3D runs at almost twice 240 fps here, and in other games this one is only a little behind it.",
      from.geekawhat9070xt,
      from.geekawhat9950x3d,
    ),
    "r7-9800x3d": measured(475, "1080p", COMPETITIVE, from.geekawhat9070xt, "Radeon RX 9070 XT"),
  },
  gpu: {
    integrated: [
      estimate(
        60,
        "A test of this processor passes 60 fps at medium settings. It does not say whether upscaling was on.",
        from.wccftechApu,
      ),
      estimate(0, TOO_MANY_PIXELS, from.wccftechApu),
      estimate(0, TOO_MANY_PIXELS, from.wccftechApu),
    ],
    rtx5060: [
      estimate(
        144,
        "A tool that works out results from other tests puts it right at 240 fps, too close to promise.",
        from.geekawhatCompare,
        from.computerbaseFortnite,
      ),
      estimate(
        60,
        "1440p has 1.78 times the pixels of 1080p. Its estimated 1080p result divided by that falls short of 144 fps.",
        from.geekawhatCompare,
      ),
      estimate(
        0,
        "Its estimated 1080p result divided by four lands right at 60 fps, too close to promise.",
        from.geekawhatCompare,
      ),
    ],
    rx9060xt: [
      measured(316, "1080p", COMPETITIVE, from.geekawhat9060xt),
      estimate(
        144,
        "1440p has 1.78 times the pixels of 1080p. Its 1080p result divided by that is still well above 144 fps.",
        from.geekawhat9060xt,
      ),
      estimate(60, FOUR_TIMES, from.geekawhat9060xt),
    ],
    rx9070: [
      measured(423.7, "1080p", COMPETITIVE, from.geekawhat9060xt),
      estimate(
        144,
        "1440p has 1.78 times the pixels of 1080p. Its 1080p result divided by that lands just short of 240 fps.",
        from.geekawhat9060xt,
      ),
      estimate(60, FOUR_TIMES, from.geekawhat9060xt),
    ],
    rx9070xt: [
      measured(475, "1080p", COMPETITIVE, from.geekawhat9070xt),
      estimate(
        240,
        "1440p has 1.78 times the pixels of 1080p. Its 1080p result divided by that is still above 240 fps.",
        from.geekawhat9070xt,
      ),
      estimate(60, FOUR_TIMES, from.geekawhat9070xt),
    ],
    rtx5070ti: [
      measured(405, "1080p", COMPETITIVE, from.geekawhat5070ti),
      estimate(
        240,
        "It is about as fast as the RX 9070 XT in most tests, and that card should stay above 240 fps here.",
        from.geekawhat9070xt,
        from.cyberpunk1440,
      ),
      estimate(60, FOUR_TIMES, from.geekawhat5070ti),
    ],
    rtx5080: [
      measured(440, "1080p", COMPETITIVE, from.geekawhat5080),
      estimate(
        240,
        "It is faster than the RX 9070 XT in most tests, and that card should stay above 240 fps here.",
        from.geekawhat9070xt,
        from.cyberpunk1440,
      ),
      estimate(60, FOUR_TIMES, from.geekawhat5080),
    ],
  },
};
