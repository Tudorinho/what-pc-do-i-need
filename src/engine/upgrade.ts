import { resolutions, targets } from "../data/games";
import { chooseForGame, type Choice, type Goal } from "./choose";

/** Harder goals than this one, closest first: more pixels at the same frame rate, then more frames. */
function harder({ game, fps, resolution }: Goal): Goal[] {
  return [
    ...resolutions.slice(resolutions.indexOf(resolution) + 1).map((res) => ({ game, fps, resolution: res })),
    ...targets.filter((target) => target > fps).map((target) => ({ game, fps: target, resolution })),
  ];
}

const samePair = (a: Choice, b: Choice) => a.cpu.id === b.cpu.id && a.gpu?.id === b.gpu?.id;

export interface NextSteps {
  /** Harder goals the very same parts reach. */
  free: Goal[];
  /** The first harder goal that needs different parts. */
  paid: Choice | null;
}

export function nextSteps(choice: Choice): NextSteps {
  const options = harder(choice.reached)
    .map(chooseForGame)
    .filter((option) => !option.missed);
  return {
    free: options.filter((option) => samePair(option, choice)).map((option) => option.reached),
    paid: options.find((option) => !samePair(option, choice)) ?? null,
  };
}
