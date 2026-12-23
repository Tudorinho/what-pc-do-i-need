import { resolutions, targets } from "../data/games";
import { chooseForGame, type Choice, type Goal } from "./choose";

const level = ({ resolution }: Goal) => resolutions.indexOf(resolution);

/** Whether `a` asks for at least as much as `b` in both frames and pixels. */
const covers = (a: Goal, b: Goal) => a.fps >= b.fps && level(a) >= level(b);

/** Every harder goal: more pixels at the same frame rate, then more frames at the same resolution, then both. */
function harder(goal: Goal): Goal[] {
  const all = targets
    .flatMap((fps) => resolutions.map((resolution): Goal => ({ game: goal.game, fps, resolution })))
    .filter((other) => covers(other, goal) && !covers(goal, other));
  return [
    ...all.filter((other) => other.fps === goal.fps),
    ...all.filter((other) => other.resolution === goal.resolution),
    ...all.filter((other) => other.fps !== goal.fps && other.resolution !== goal.resolution),
  ];
}

const samePair = (a: Choice, b: Choice) => a.cpu.id === b.cpu.id && a.gpu?.id === b.gpu?.id;

export interface NextSteps {
  /** The furthest goals the very same parts reach. */
  free: Goal[];
  /** The closest harder goal that needs different parts. */
  paid: Choice | null;
}

export function nextSteps(choice: Choice): NextSteps {
  const options = harder(choice.reached)
    .map(chooseForGame)
    .filter((option) => !option.missed);
  const free = options.filter((option) => samePair(option, choice)).map((option) => option.reached);
  return {
    free: free
      .filter((goal) => !free.some((other) => other !== goal && covers(other, goal)))
      .sort((a, b) => a.fps - b.fps),
    paid: options.find((option) => !samePair(option, choice)) ?? null,
  };
}
