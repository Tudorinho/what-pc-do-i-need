import type { Basis, Judgement, Reaches, Resolution, Source } from "../types";

/**
 * The highest frame rate each part reaches in each game: 0, 60, 144 or 240.
 *
 * Measured: a publication ran this part in this game and gave its hardware and settings. The settings and the
 * resolution are the ones we judge, or harder ones.
 *
 * Estimate: anything else. The evidence has to clear the frame rate with a tenth to spare. When it does not, or when
 * we are not sure, the lower frame rate is written down: a PC that is a little too good disappoints nobody.
 */

const FAST_BENCH = "Ryzen 7 9800X3D";

const targetBelow = (fps: number): Reaches => (fps >= 240 ? 240 : fps >= 144 ? 144 : fps >= 60 ? 60 : 0);

export const measured = (
  fps: number,
  resolution: Resolution,
  settings: string,
  source: Source,
  bench = FAST_BENCH,
  note?: string,
): Judgement => ({
  reaches: targetBelow(fps),
  basis: { label: "Measured", fps, resolution, settings, bench, source, ...(note && { note }) },
});

export const estimate = (reaches: Reaches, why: string, ...sources: [Source, ...Source[]]): Judgement => ({
  reaches,
  basis: { label: "Estimate", why, sources } satisfies Basis,
});

export type ByResolution = readonly [fullHd: Judgement, quadHd: Judgement, ultraHd: Judgement];

export interface GameJudgements {
  cpu: Record<string, Judgement>;
  gpu: Record<string, ByResolution>;
}

export const TOO_MANY_PIXELS = "The graphics inside the processor are already near their limit at 1080p in this game.";
