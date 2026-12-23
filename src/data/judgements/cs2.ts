import { sources as from } from "../sources";
import { estimate, measured, TOO_MANY_PIXELS, type GameJudgements } from "./record";

const VERY_HIGH = "Very High";
const LOTS_OF_ROOM = "In a comparison of processors, even the slower Ryzen 5 7600X runs at more than twice 240 fps.";

export const cs2: GameJudgements = {
  cpu: {
    "r5-8600g": estimate(
      144,
      "A Ryzen 5 7600X runs far above 240 fps. This one has a smaller cache, which this game punishes.",
      from.wccftechCpu,
    ),
    "r5-9600x": estimate(240, LOTS_OF_ROOM, from.wccftechCpu),
    "r9-9900x": estimate(240, LOTS_OF_ROOM, from.wccftechCpu),
    "r9-9950x": estimate(240, LOTS_OF_ROOM, from.wccftechCpu),
    "r7-7800x3d": estimate(240, LOTS_OF_ROOM, from.wccftechCpu),
    "r7-9800x3d": measured(601.5, "1080p", "Low", from.pcguide9800x3d, "GeForce RTX 4070 Ti"),
  },
  gpu: {
    integrated: [
      estimate(
        60,
        "The slightly faster graphics in the Ryzen 7 8700G run at about twice 60 fps at medium settings.",
        from.gigazine,
      ),
      estimate(0, TOO_MANY_PIXELS, from.gigazine),
      estimate(0, TOO_MANY_PIXELS, from.gigazine),
    ],
    rtx5060: [
      estimate(240, "The older, slower RTX 4060 runs far above 240 fps at medium settings.", from.computerbaseCs2),
      estimate(
        144,
        "1440p has 1.78 times the pixels of 1080p. The older RTX 4060’s result divided by that is well above 144 fps.",
        from.computerbaseCs2,
      ),
      estimate(
        60,
        "4K has four times the pixels of 1080p. The older RTX 4060’s result divided by four is well above 60 fps.",
        from.computerbaseCs2,
      ),
    ],
    rx9060xt: [
      estimate(240, "The older, slower RX 7600 runs far above 240 fps at medium settings.", from.computerbaseCs2),
      estimate(
        144,
        "1440p has 1.78 times the pixels of 1080p. The older RX 7600’s result divided by that is well above 144 fps.",
        from.computerbaseCs2,
      ),
      estimate(
        60,
        "4K has four times the pixels of 1080p. The older RX 7600’s result divided by four is well above 60 fps.",
        from.computerbaseCs2,
      ),
    ],
    rx9070: [
      estimate(240, "The slower RTX 5060 Ti already passes 240 fps at Very High settings.", from.pcguide5060ti),
      estimate(144, "The slower RTX 5060 Ti already passes 144 fps at Very High settings.", from.pcguide5060ti),
      estimate(60, "The slower RTX 5060 Ti already passes 60 fps at Very High settings.", from.pcguide5060ti),
    ],
    rx9070xt: [
      measured(339, "1080p", VERY_HIGH, from.pcguide9070xt),
      estimate(
        240,
        "It falls just short of 240 fps at Very High settings, and competitive settings are much lighter.",
        from.pcguide9070xt,
        from.computerbaseCs2,
      ),
      measured(110, "4K", VERY_HIGH, from.pcguide9070xt),
    ],
    rtx5070ti: [
      estimate(240, "The slower RTX 5070 runs far above 240 fps at Very High settings.", from.pcguide9070xt),
      estimate(
        240,
        "The slower RTX 5070 passes 240 fps at Very High settings, and competitive settings are lighter.",
        from.pcguide9070xt,
      ),
      estimate(60, "The slower RTX 5070 runs at about twice 60 fps at Very High settings.", from.pcguide9070xt),
    ],
    rtx5080: [
      measured(468, "1080p", VERY_HIGH, from.pcguide5080),
      measured(346, "1440p", VERY_HIGH, from.pcguide5080),
      measured(188, "4K", VERY_HIGH, from.pcguide5080),
    ],
  },
};
