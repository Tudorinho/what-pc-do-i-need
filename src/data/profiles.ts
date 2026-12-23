import { sources as from } from "./sources";
import type { Estimate, Ram, Ssd, Work } from "./types";

export interface Profile {
  name: string;
  cpu: string;
  gpu: string | null;
  ram: Ram["gb"];
  tb: Ssd["tb"];
  basis: Estimate;
  reasons: { cpu: string; gpu?: string };
  /** The first thing worth paying more for. */
  upgrade: { gpu?: string; ram?: Ram["gb"]; text: string };
}

/** Making things is judged by what the programs ask for, not by frame rates. */
export const profiles: Record<Work, Profile> = {
  photo: {
    name: "editing photos",
    cpu: "r5-9600x",
    gpu: "rtx5060",
    ram: 32,
    tb: 1,
    basis: {
      label: "Estimate",
      why: "Adobe asks for 16 GB of memory or more, and a graphics card with 8 GB for the AI tools in Lightroom Classic.",
      sources: [from.lightroom],
    },
    reasons: {
      cpu: "Editing photos is mostly one step after another. This one is quick at that and has six cores for exports.",
      gpu: "Lightroom’s AI tools, such as Denoise, ask for 8 GB on the graphics card. This is the cheapest card here with that.",
    },
    upgrade: { ram: 64, text: "64 GB of memory helps with panoramas and many large photos open at once." },
  },
  music: {
    name: "making music",
    cpu: "r5-9600x",
    gpu: null,
    ram: 16,
    tb: 1,
    basis: {
      label: "Estimate",
      why: "The makers of FL Studio recommend four processor cores, 8 to 16 GB of memory and an SSD. This has six cores.",
      sources: [from.flStudio],
    },
    reasons: {
      cpu: "Every plugin runs on the processor. It also draws the screen, so there is no graphics card to pay for.",
    },
    upgrade: { ram: 32, text: "32 GB of memory gives large sample libraries room." },
  },
  video: {
    name: "editing videos",
    cpu: "r9-9900x",
    gpu: "rtx5060",
    ram: 32,
    tb: 2,
    basis: {
      label: "Estimate",
      why: "DaVinci Resolve asks for 32 GB of memory when you use its effects page, and at least 4 GB on a graphics card.",
      sources: [from.resolve],
    },
    reasons: {
      cpu: "Exporting a video keeps many cores busy at once. This one has twelve.",
      gpu: "It speeds up effects and playback, with twice the graphics memory DaVinci Resolve asks for.",
    },
    upgrade: { ram: 64, text: "64 GB of memory keeps long 4K timelines smooth." },
  },
  "3d": {
    name: "making 3D models",
    cpu: "r9-9900x",
    gpu: "rtx5060",
    ram: 32,
    tb: 2,
    basis: {
      label: "Estimate",
      why: "Blender recommends eight cores, 32 GB of memory and 8 GB on the graphics card. This meets all three.",
      sources: [from.blender],
    },
    reasons: {
      cpu: "Simulations and processor renders use every core. Blender recommends eight, and this has twelve.",
      gpu: "Blender renders on the graphics card, and an NVIDIA RTX card can use its fastest method.",
    },
    upgrade: { gpu: "rtx5070ti", text: "A GeForce RTX 5070 Ti renders faster and holds scenes twice the size." },
  },
};
