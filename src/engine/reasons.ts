import type { AnyPart, Slot } from "../data/types";
import type { Wanted } from "./fit";

type RestSlot = Exclude<Slot, "cpu" | "gpu">;

/** Why each of the remaining parts is there. The processor and graphics card get their reasons from the goal. */
const reasons: Record<RestSlot, (wanted: Wanted) => string> = {
  ram: ({ ram }) =>
    ({
      16: "Enough for what you want to do. Two sticks work faster than one.",
      32: "Room for a big program or game with a browser and voice chat open. Two sticks work faster than one.",
      64: "Very large projects stay in memory instead of on the drive.",
    })[ram],
  board: () => "It connects everything and has Wi-Fi. A dearer one would not make the PC faster.",
  ssd: ({ tb }) =>
    tb === 2
      ? "Large games and projects fill 1 TB quickly."
      : "Fast, with room for Windows, your programs and a few large games.",
  cooler: ({ extra }) =>
    extra === "quiet"
      ? "A larger cooler can turn its fans more slowly, so you hear less of it."
      : "It handles more heat than this processor makes, for very little money.",
  psu: ({ gpu }) =>
    gpu
      ? "It covers what the maker of the graphics card recommends, with power to spare."
      : "The smallest one on our list, and far more than this PC needs. It leaves room for a graphics card later.",
  case: ({ extra, small }) => {
    if (extra === "quiet") {
      return small ? "Small, with panels lined to keep the noise in." : "Its panels are lined to keep the noise in.";
    }
    if (extra === "looks") {
      return small
        ? "Small, with a walnut front that suits a living room."
        : "It comes with coloured lights and good airflow.";
    }
    if (small || extra === "small") return "Much smaller than an ordinary tower, and every part here still fits.";
    return "The cheapest case on our list, with good airflow. The lights are a bonus.";
  },
};

export const reasonFor = (part: AnyPart, wanted: Wanted): string => reasons[part.slot as RestSlot](wanted);
