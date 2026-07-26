export type NumberSelector<TValue> = (
  value: TValue,
  index: number,
  values: readonly TValue[],
) => number;

/** Sums numeric keys selected from the input values. */
export function sumBy<TValue>(
  values: readonly TValue[],
  selectNumber: NumberSelector<TValue>,
): number {
  return values.reduce(
    (total, value, index) => total + selectNumber(value, index, values),
    0,
  );
}
