import type { Build } from "../engine/recommend";
import { lei } from "../format";
import { slots } from "./slots";

/** The parts as plain text, to paste into a message or a note. */
export function partsAsText(build: Build): string {
  const lines = build.parts.map(
    ({ part }) => `${slots[part.slot].name}: ${part.name}, ${lei(part.price.lei)}\n${part.price.url}`,
  );
  return [build.title, ...lines, `About ${lei(build.total)} in all, without a screen or Windows.`].join("\n\n");
}
