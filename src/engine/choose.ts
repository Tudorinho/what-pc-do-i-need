import { resolutions, targets } from "../data/games";
import { cpuJudgement, gpuJudgement } from "../data/judgements";
import { parts } from "../data/parts";
import type { Basis, Cpu, GameId, Gpu, Resolution, Target } from "../data/types";

export interface Goal {
  game: GameId;
  fps: Target;
  resolution: Resolution;
}

export interface Choice {
  cpu: Cpu;
  gpu: Gpu | null;
  /** What this pair is good for. The same as the goal, unless the goal was out of reach. */
  reached: Goal;
  missed: boolean;
  cpuBasis: Basis;
  gpuBasis: Basis;
  label: Basis["label"];
}

type Pair = Pick<Choice, "cpu" | "gpu">;

const priceOf = ({ cpu, gpu }: Pair) => cpu.price.lei + (gpu?.price.lei ?? 0);

function cheapestPair({ game, fps, resolution }: Goal): Pair | null {
  const cards = parts.gpu.filter((gpu) => gpuJudgement(game, gpu.id, resolution).reaches >= fps);
  const builtInIsEnough = gpuJudgement(game, "integrated", resolution).reaches >= fps;
  const pairs = parts.cpu
    .filter((cpu) => cpuJudgement(game, cpu.id).reaches >= fps)
    .flatMap((cpu): Pair[] => [
      ...cards.map((gpu) => ({ cpu, gpu })),
      ...(builtInIsEnough && cpu.graphics === "strong" ? [{ cpu, gpu: null }] : []),
    ]);
  return pairs.sort((a, b) => priceOf(a) - priceOf(b))[0] ?? null;
}

/** The goal itself, then lower frame rates at the same resolution, then the same again one resolution down. */
function fallbacks({ game, fps, resolution }: Goal): Goal[] {
  const lowerFps = targets.filter((target) => target <= fps).reverse();
  const lowerResolutions = resolutions.slice(0, resolutions.indexOf(resolution) + 1).reverse();
  return lowerResolutions.flatMap((res) => lowerFps.map((target) => ({ game, fps: target, resolution: res })));
}

export function chooseForGame(goal: Goal): Choice {
  for (const reached of fallbacks(goal)) {
    const pair = cheapestPair(reached);
    if (!pair) continue;
    const cpuBasis = cpuJudgement(goal.game, pair.cpu.id).basis;
    const gpuBasis = gpuJudgement(goal.game, pair.gpu?.id ?? "integrated", reached.resolution).basis;
    return {
      ...pair,
      reached,
      missed: reached.fps !== goal.fps || reached.resolution !== goal.resolution,
      cpuBasis,
      gpuBasis,
      label: cpuBasis.label === "Measured" && gpuBasis.label === "Measured" ? "Measured" : "Estimate",
    };
  }
  throw new Error(`Nothing on the list runs ${goal.game}`);
}
