import type { GameId, Judgement, Resolution } from "../types";
import { apex } from "./apex";
import { cs2 } from "./cs2";
import { cyberpunk } from "./cyberpunk";
import { fortnite } from "./fortnite";
import { minecraft } from "./minecraft";
import { rdr2 } from "./rdr2";
import type { GameJudgements } from "./record";

const judgements: Record<GameId, GameJudgements> = { minecraft, cs2, fortnite, apex, rdr2, cyberpunk };

export function cpuJudgement(game: GameId, cpuId: string): Judgement {
  const found = judgements[game].cpu[cpuId];
  if (!found) throw new Error(`Nobody judged ${cpuId} in ${game}`);
  return found;
}

/** `gpuId` is a card's id, or "integrated" for the graphics inside a processor marked as strong. */
export function gpuJudgement(game: GameId, gpuId: string, resolution: Resolution): Judgement {
  const row = judgements[game].gpu[gpuId];
  if (!row) throw new Error(`Nobody judged ${gpuId} in ${game}`);
  return row[resolution === "1080p" ? 0 : resolution === "1440p" ? 1 : 2];
}
