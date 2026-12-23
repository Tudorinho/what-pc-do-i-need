import { games } from "../data/games";
import { parts } from "../data/parts";
import { profiles } from "../data/profiles";
import type { AnyPart, Answers, Basis, Cpu, Gpu } from "../data/types";
import { chooseForGame, type Choice, type Goal } from "./choose";
import { fit, type Wanted } from "./fit";
import { reasonFor } from "./reasons";
import { nextSteps } from "./upgrade";

export interface BuildPart {
  part: AnyPart;
  reason: string;
}

export interface Build {
  title: string;
  /** Processor first, then the graphics card if there is one, then the rest. */
  parts: BuildPart[];
  /** In lei, rounded to 50. */
  total: number;
  /** Set when the goal was out of reach. */
  missed: string | null;
  /** Null when nothing is claimed about speed. */
  label: Basis["label"] | null;
  evidence: { about: "Processor" | "Graphics card" | "The whole PC"; basis: Basis }[];
  screen: string | null;
  /** More that the very same parts can do. */
  also: string | null;
  upgrade: { text: string; lei: number | null };
  /** The day the oldest price was read. */
  oldestPrice: string;
}

type Claims = Omit<Build, "parts" | "total" | "oldestPrice">;

const to50 = (lei: number) => Math.round(lei / 50) * 50;
const cost = (list: AnyPart[]) => list.reduce((sum, part) => sum + part.price.lei, 0);
const everyPart = (wanted: Wanted): AnyPart[] => [wanted.cpu, ...(wanted.gpu ? [wanted.gpu] : []), ...fit(wanted)];

function byId<P extends AnyPart>(list: P[], id: string): P {
  const found = list.find((part) => part.id === id);
  if (!found) throw new Error(`${id} is not on the list`);
  return found;
}

function assemble(wanted: Wanted, reasons: { cpu: string; gpu?: string }, claims: Claims): Build {
  const list = everyPart(wanted);
  return {
    ...claims,
    parts: list.map((part) => ({
      part,
      reason: part.slot === "cpu" ? reasons.cpu : part.slot === "gpu" ? (reasons.gpu ?? "") : reasonFor(part, wanted),
    })),
    total: to50(cost(list)),
    oldestPrice: list.map((part) => part.price.read).sort()[0],
  };
}

/** "GeForce RTX 5060 8 GB", without the maker of the card. */
const shortName = (part: AnyPart) => part.name.replace(/ \(.+\)$/, "");

const inWords = (list: string[]) => new Intl.ListFormat("en-GB").format(list);

/** What the dearer PC has that this one does not, so its price never hides a part. */
function changes(from: AnyPart[], to: AnyPart[]): string[] {
  return to
    .filter((part) => !from.some((other) => other.id === part.id))
    .map((part) => {
      if (part.slot === "ram") return `${part.gb} GB of memory`;
      if (part.slot === "psu") return `a ${part.watts} W power supply`;
      return shortName(part);
    });
}

const at = ({ fps, resolution }: Goal) => `${fps} fps at ${resolution}`;

function gameReasons({ gpu, gpuBasis, reached }: Choice) {
  const { name } = games[reached.game];
  const pace = {
    60: "At 60 fps every processor on our list keeps up, so this is simply the cheapest that suits the rest.",
    144: "At 144 fps it has about 7 milliseconds to prepare each frame. This is the cheapest one here that keeps up.",
    240: "At 240 fps it has about 4 milliseconds to prepare each frame. This is the cheapest one here that keeps up.",
  }[reached.fps];
  return {
    cpu: gpu ? pace : `Its built-in graphics can run ${name}, so you don’t pay for a separate card.`,
    gpu: `The cheapest card on our list that ${gpuBasis.label === "Measured" ? "reaches" : "should reach"} ${at(reached)} in ${name}.`,
  };
}

function gameWanted(choice: Choice, extra: Answers["extra"]): Wanted {
  return {
    cpu: choice.cpu,
    gpu: choice.gpu,
    ram: choice.gpu ? 32 : 16,
    tb: games[choice.reached.game].bigInstall ? 2 : 1,
    extra,
    small: false,
  };
}

function forGame({ game, fps, res, extra }: Extract<Answers, { use: "games" }>): Build {
  const goal: Goal = { game, fps, resolution: res };
  const choice = chooseForGame(goal);
  const { reached } = choice;
  const { name } = games[game];
  const wanted = gameWanted(choice, extra);
  const { free, paid } = nextSteps(choice);

  return assemble(wanted, gameReasons(choice), {
    title: `A PC for ${name} at ${reached.fps} fps, ${reached.resolution}`,
    missed: choice.missed
      ? `We can’t back ${at(goal)} in ${name} with anything on our list. The closest we can is ${at(reached)}, so that is what this PC is for.`
      : null,
    label: choice.label,
    evidence: [
      { about: "Processor", basis: choice.cpuBasis },
      { about: "Graphics card", basis: choice.gpuBasis },
    ],
    screen:
      reached.fps > 60
        ? `You also need a ${reached.fps} Hz screen. A 60 Hz screen shows only 60 of those frames each second.`
        : null,
    also: free.length > 0 ? `The same parts should also manage ${inWords(free.map(at))}.` : null,
    upgrade: paid
      ? {
          text: `${inWords(changes(everyPart(wanted), everyPart(gameWanted(paid, extra))))} would take you to ${at(paid.reached)}.`,
          lei: to50(cost(everyPart(gameWanted(paid, extra))) - cost(everyPart(wanted))),
        }
      : { text: "This is as far as the parts on our list go.", lei: null },
  });
}

function forFilms({ room, extra }: Extract<Answers, { use: "films" }>): Build {
  // Every processor on the list can draw the screen and play 4K video.
  const cpu: Cpu = [...parts.cpu].sort((a, b) => a.price.lei - b.price.lei)[0];
  const wanted: Wanted = { cpu, gpu: null, ram: 16, tb: 1, extra, small: room === "tv" };
  return assemble(
    wanted,
    { cpu: "It draws the screen and plays 4K video by itself, so you don’t need a graphics card." },
    {
      title: room === "tv" ? "A PC for films, under the TV" : "A PC for films and browsing",
      missed: null,
      label: null,
      evidence: [],
      screen: null,
      also: null,
      upgrade: { text: "If games come along later, you can add a graphics card to this same PC.", lei: null },
    },
  );
}

function forWork({ work, extra }: Extract<Answers, { use: "create" }>): Build {
  const profile = profiles[work];
  const card = (id: string | null): Gpu | null => (id ? byId(parts.gpu, id) : null);
  const wanted: Wanted = {
    cpu: byId(parts.cpu, profile.cpu),
    gpu: card(profile.gpu),
    ram: profile.ram,
    tb: profile.tb,
    extra,
    small: false,
  };
  const better: Wanted = {
    ...wanted,
    ram: profile.upgrade.ram ?? wanted.ram,
    gpu: profile.upgrade.gpu ? card(profile.upgrade.gpu) : wanted.gpu,
  };
  return assemble(wanted, profile.reasons, {
    title: `A PC for ${profile.name}`,
    missed: null,
    label: profile.basis.label,
    evidence: [{ about: "The whole PC", basis: profile.basis }],
    screen: null,
    also: null,
    upgrade: { text: profile.upgrade.text, lei: to50(cost(everyPart(better)) - cost(everyPart(wanted))) },
  });
}

/** Turns a finished survey into a PC. */
export function recommend(answers: Answers): Build {
  if (answers.use === "games") return forGame(answers);
  if (answers.use === "films") return forFilms(answers);
  return forWork(answers);
}
