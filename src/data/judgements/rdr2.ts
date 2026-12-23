import { sources as from } from "../sources";
import { estimate, TOO_MANY_PIXELS, type GameJudgements } from "./record";

const NO_TEST_ABOVE_60 = "It has room to spare at 60 fps. We found no test with these settings that shows 144 fps.";

export const rdr2: GameJudgements = {
  cpu: Object.fromEntries(
    ["r5-8600g", "r5-9600x", "r9-9900x", "r9-9950x", "r7-7800x3d", "r7-9800x3d"].map((id) => [
      id,
      estimate(
        60,
        "A PC with an ordinary Ryzen 7 7700 runs at about twice 60 fps. We found no test that shows 144 fps.",
        from.ichip7700,
      ),
    ]),
  ),
  gpu: {
    integrated: [
      estimate(0, "Even the RTX 5060, several times faster, is not far above 60 fps at 1080p.", from.ichip5060),
      estimate(0, TOO_MANY_PIXELS, from.ichip5060),
      estimate(0, TOO_MANY_PIXELS, from.ichip5060),
    ],
    rtx5060: [
      estimate(
        60,
        "A video test, reported in writing, has it above 60 fps. It does not list its settings.",
        from.ichip5060,
      ),
      estimate(0, "It has little to spare at 1080p, and we found no test that shows 60 fps at 1440p.", from.ichip5060),
      estimate(0, "It has little to spare at 1080p, and 4K has four times the pixels.", from.ichip5060),
    ],
    rx9060xt: [
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed9060xt),
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed9060xt),
      estimate(0, "A test at a mix of high and medium settings has it just under 60 fps.", from.noobfeed9060xt),
    ],
    rx9070: [
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed9070),
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed9070),
      estimate(60, "A test has it around 60 fps at Ultra, with dips. High settings are lighter.", from.noobfeed9070),
    ],
    rx9070xt: [
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed9070),
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed9070),
      estimate(60, "The slower RX 9070 is around 60 fps at Ultra. High settings are lighter.", from.noobfeed9070),
    ],
    rtx5070ti: [
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed9070),
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed9070),
      estimate(60, "The slower RX 9070 is around 60 fps at Ultra. High settings are lighter.", from.noobfeed9070),
    ],
    rtx5080: [
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed5080),
      estimate(60, NO_TEST_ABOVE_60, from.noobfeed5080),
      estimate(
        60,
        "A test has it at about 60 fps at the highest settings. High settings are lighter.",
        from.noobfeed5080,
      ),
    ],
  },
};
