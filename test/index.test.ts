import { describe, expect, it, vi } from "vitest";

import { sumBy } from "../src/index.js";

describe("sumBy", () => {
  it("adds selected numbers with full selector context", () => {
    const values = [{ amount: 2 }, { amount: 3 }];
    const selector = vi.fn<
      (
        value: { amount: number },
        index: number,
        input: readonly { amount: number }[],
      ) => number
    >((value) => value.amount);

    expect(sumBy(values, selector)).toBe(5);
    expect(selector).toHaveBeenNthCalledWith(2, values[1], 1, values);
  });

  it("returns zero without selecting from empty input", () => {
    const selector = vi.fn<(value: never) => number>();
    expect(sumBy([], selector)).toBe(0);
    expect(selector).not.toHaveBeenCalled();
  });
});
