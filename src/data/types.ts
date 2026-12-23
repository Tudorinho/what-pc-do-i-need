export type Slot = "cpu" | "gpu" | "ram" | "board" | "ssd" | "cooler" | "psu" | "case";
export type Target = 60 | 144 | 240;
export type Resolution = "1080p" | "1440p" | "4K";
export type Extra = "none" | "quiet" | "looks" | "small";
export type GameId = "minecraft" | "cs2" | "fortnite" | "apex" | "rdr2" | "cyberpunk";
export type Work = "photo" | "music" | "video" | "3d";
export type Room = "desk" | "tv";
export type BoardSize = "ATX" | "mATX" | "ITX";

/** Everything the survey asks. */
export type Answers =
  | { use: "games"; game: GameId; fps: Target; res: Resolution; extra: Extra }
  | { use: "films"; room: Room; extra: Extra }
  | { use: "create"; work: Work; extra: Extra };

export interface Price {
  lei: number;
  /** The product's page on eMAG. */
  url: string;
  /** The day the price was read, as YYYY-MM-DD. */
  read: string;
  /** Made up while building the site. The site cannot be published while any part has it. */
  placeholder?: true;
  euro?: { amount: number; url: string };
}

interface Part {
  id: string;
  name: string;
  price: Price;
  /** Where the facts used for fitting come from. */
  specs: string;
}

export interface Cpu extends Part {
  slot: "cpu";
  socket: "AM5";
  watts: number;
  /** "strong" graphics can run light games, "basic" ones only draw the desktop and play video. */
  graphics: "basic" | "strong";
  /** Order of strength in games. Higher is faster. */
  rank: number;
}

export interface Gpu extends Part {
  slot: "gpu";
  watts: number;
  /** The power supply its maker recommends. */
  psuWatts: number;
  lengthMm: number;
  rank: number;
}

export interface Ram extends Part {
  slot: "ram";
  gb: 16 | 32 | 64;
  sticks: 2;
}

export interface Board extends Part {
  slot: "board";
  socket: "AM5";
  size: BoardSize;
  wifi: true;
}

export interface Ssd extends Part {
  slot: "ssd";
  tb: 1 | 2;
}

export interface Cooler extends Part {
  slot: "cooler";
  maxWatts: number;
  heightMm: number;
  quiet: boolean;
}

export interface Psu extends Part {
  slot: "psu";
  watts: number;
}

export interface Case extends Part {
  slot: "case";
  sizes: BoardSize[];
  gpuMm: number;
  coolerMm: number;
  small: boolean;
  tags: ("quiet" | "looks")[];
}

export type AnyPart = Cpu | Gpu | Ram | Board | Ssd | Cooler | Psu | Case;

export interface Parts {
  cpu: Cpu[];
  gpu: Gpu[];
  ram: Ram[];
  board: Board[];
  ssd: Ssd[];
  cooler: Cooler[];
  psu: Psu[];
  case: Case[];
}
