import type { Slot } from "../data/types";

/** The name and colours of each kind of part, the same everywhere on the site. */
export const slots: Record<Slot, { name: string; background: string; text: string }> = {
  cpu: { name: "Processor", background: "#ffc629", text: "#1d1246" },
  gpu: { name: "Graphics card", background: "#ff6652", text: "#1d1246" },
  ram: { name: "Memory", background: "#58b947", text: "#1d1246" },
  board: { name: "Motherboard", background: "#1d1246", text: "#fff" },
  ssd: { name: "Storage", background: "#8ad4ff", text: "#1d1246" },
  cooler: { name: "Cooler", background: "#d9d4ee", text: "#1d1246" },
  psu: { name: "Power supply", background: "#6a43e0", text: "#fff" },
  case: { name: "Case", background: "#ffb3c7", text: "#1d1246" },
};
