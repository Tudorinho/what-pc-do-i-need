import type { Basis, GameId, Judgement, Resolution, Source } from "../types";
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

/** Every page the claims about a game rest on. A page counts as Measured when any claim quotes a result from it. */
export function sourcesFor(game: GameId): { source: Source; label: Basis["label"] }[] {
  const { cpu, gpu } = judgements[game];
  const found = new Map<string, { source: Source; label: Basis["label"] }>();
  for (const { basis } of [...Object.values(cpu), ...Object.values(gpu).flat()]) {
    for (const source of basis.label === "Measured" ? [basis.source] : basis.sources) {
      if (basis.label === "Measured" || !found.has(source.url)) found.set(source.url, { source, label: basis.label });
    }
  }
  return [...found.values()].sort((a, b) => b.label.localeCompare(a.label));
}
