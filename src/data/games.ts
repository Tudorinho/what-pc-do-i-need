import type { Game, GameId, Resolution, Target } from "./types";

const COMPETITIVE = "Competitive settings: mostly low";
const HIGH = "High settings, no ray tracing";

export const games: Record<GameId, Game> = {
  minecraft: {
    id: "minecraft",
    name: "Minecraft",
    settings: "Java Edition as it installs, no mods or shaders",
    bigInstall: false,
  },
  cs2: { id: "cs2", name: "Counter-Strike 2", settings: COMPETITIVE, bigInstall: false },
  fortnite: { id: "fortnite", name: "Fortnite", settings: COMPETITIVE, bigInstall: false },
  apex: { id: "apex", name: "Apex Legends", settings: COMPETITIVE, bigInstall: false },
  rdr2: { id: "rdr2", name: "Red Dead Redemption 2", settings: HIGH, bigInstall: true },
  cyberpunk: { id: "cyberpunk", name: "Cyberpunk 2077", settings: HIGH, bigInstall: true },
};

export const gameIds = Object.keys(games) as GameId[];
export const targets: Target[] = [60, 144, 240];
export const resolutions: Resolution[] = ["1080p", "1440p", "4K"];
