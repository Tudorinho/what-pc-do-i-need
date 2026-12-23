import { parts } from "../data/parts";
import type { AnyPart, Board, Case, Cooler, Cpu, Extra, Gpu, Psu, Ram, Ssd } from "../data/types";

export interface Wanted {
  cpu: Cpu;
  gpu: Gpu | null;
  ram: Ram["gb"];
  tb: Ssd["tb"];
  extra: Extra;
  /** Asked for by the place it will live, on top of anything in `extra`. */
  small: boolean;
}

/** Spare power, so the supply neither runs at its limit nor has to be replaced with the next graphics card. */
const HEADROOM = 1.5;

const cheapest = <P extends AnyPart>(list: P[]): P | undefined =>
  [...list].sort((a, b) => a.price.lei - b.price.lei)[0];

const cost = (list: AnyPart[]) => list.reduce((sum, part) => sum + part.price.lei, 0);

const powerfulEnough = (psu: Psu, { cpu, gpu }: Wanted) =>
  psu.watts >= Math.max(gpu?.psuWatts ?? 0, HEADROOM * (cpu.watts + (gpu?.watts ?? 0)));

function suitsTaste(box: Case, cooler: Cooler, { extra, small }: Wanted) {
  if ((small || extra === "small") && !box.small) return false;
  if (extra === "quiet") return cooler.quiet && box.tags.includes("quiet");
  return extra !== "looks" || box.tags.includes("looks");
}

const fitsInside = (box: Case, board: Board, cooler: Cooler, psu: Psu, gpu: Gpu | null) =>
  box.sizes.includes(board.size) &&
  cooler.heightMm <= box.coolerMm &&
  psu.lengthMm <= box.psuMm &&
  (gpu?.lengthMm ?? 0) <= box.gpuMm;

/** Everything but the processor and graphics card. The four parts that limit each other are chosen together. */
export function fit(wanted: Wanted): AnyPart[] {
  const boards = parts.board.filter((board) => board.socket === wanted.cpu.socket);
  const coolers = parts.cooler.filter((cooler) => cooler.maxWatts >= wanted.cpu.watts);
  const supplies = parts.psu.filter((psu) => powerfulEnough(psu, wanted));

  const sets = boards.flatMap((board) =>
    coolers.flatMap((cooler) =>
      supplies.flatMap((psu) =>
        parts.case
          .filter((box) => suitsTaste(box, cooler, wanted) && fitsInside(box, board, cooler, psu, wanted.gpu))
          .map((box) => [board, cooler, psu, box]),
      ),
    ),
  );
  const set = sets.sort((a, b) => cost(a) - cost(b))[0];
  const ram = cheapest(parts.ram.filter((kit) => kit.gb === wanted.ram));
  const ssd = cheapest(parts.ssd.filter((drive) => drive.tb === wanted.tb));
  if (!set || !ram || !ssd) throw new Error(`No parts on the list fit around ${wanted.cpu.name}`);

  const [board, cooler, psu, box] = set;
  return [ram, board, ssd, cooler, psu, box];
}
