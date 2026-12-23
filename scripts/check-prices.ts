/** Stops a deploy while any price is made up, and lists how old the prices are. */
import { parts } from "../src/data/parts";

const all = Object.values(parts).flat();
const madeUp = all.filter((part) => part.price.placeholder);
const days = all.map((part) => part.price.read).sort();

console.log(`${all.length} prices, read between ${days[0]} and ${days.at(-1)}.`);
if (madeUp.length > 0) {
  console.error(`Made-up prices: ${madeUp.map((part) => part.id).join(", ")}`);
  process.exit(1);
}
