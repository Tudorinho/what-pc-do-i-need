import { describe, expect, test } from "vitest";
import { parts } from "../src/data/parts";
import type { AnyPart, Slot } from "../src/data/types";
import { fit, type Wanted } from "../src/engine/fit";

const cpu = (id: string) => parts.cpu.find((part) => part.id === id)!;
const gpu = (id: string) => parts.gpu.find((part) => part.id === id)!;
const pick = <S extends Slot>(list: AnyPart[], slot: S) =>
  list.find((part) => part.slot === slot) as Extract<AnyPart, { slot: S }>;

const wanted: Wanted = { cpu: cpu("r5-9600x"), gpu: gpu("rtx5060"), ram: 32, tb: 1, extra: "none", small: false };

describe("the rest of the build", () => {
  test("the power supply follows the graphics card maker's advice", () => {
    expect(pick(fit(wanted), "psu").watts).toBe(650);
    expect(pick(fit({ ...wanted, gpu: gpu("rtx5080") }), "psu").watts).toBe(850);
  });

  test("quiet means a damped case and a quiet cooler", () => {
    const list = fit({ ...wanted, extra: "quiet" });
    expect(pick(list, "case").tags).toContain("quiet");
    expect(pick(list, "cooler").quiet).toBe(true);
  });

  test("small still has room for a long graphics card", () => {
    const list = fit({ ...wanted, gpu: gpu("rx9070xt"), extra: "small" });
    expect(pick(list, "case").small).toBe(true);
    expect(pick(list, "case").gpuMm).toBeGreaterThanOrEqual(325);
  });

  test("under the TV can be small and quiet at once", () => {
    const box = pick(fit({ ...wanted, gpu: null, extra: "quiet", small: true }), "case");
    expect(box.small && box.tags.includes("quiet")).toBe(true);
  });

  test("parts that cannot fit together are an error, not a bad build", () => {
    const huge = { ...gpu("rtx5080"), lengthMm: 900 };
    expect(() => fit({ ...wanted, gpu: huge })).toThrow("fit");
  });
});
