import { expect, test } from 'vitest';

import { levenbergMarquardt } from '../index.ts';

test('returns the improved fit that satisfies the error tolerance', () => {
  const errorTolerance = 1e-7;
  const initialValue = Math.sqrt(0.75 * errorTolerance);
  const result = levenbergMarquardt(
    { x: [0, 1], y: [0, 0] },
    ([value]) =>
      () =>
        value,
    {
      initialValues: [initialValue],
      damping: 6,
      errorTolerance,
    },
  );

  expect(result.iterations).toBe(1);
  expect(result.parameterValues[0]).toBeCloseTo(0.75 * initialValue, 12);
  expect(result.parameterError).toBeLessThanOrEqual(errorTolerance);
  expect(result.parameterError).toBeCloseTo(
    2 * result.parameterValues[0] ** 2,
    16,
  );
});

test('keeps the best improving fit when the iteration limit is reached', () => {
  const initialValue = 1;
  const result = levenbergMarquardt(
    { x: [0, 1], y: [0, 0] },
    ([value]) =>
      () =>
        value,
    {
      initialValues: [initialValue],
      damping: 20,
      errorTolerance: 0.5,
      maxIterations: 1,
    },
  );

  expect(result.iterations).toBe(1);
  expect(result.parameterValues[0]).toBeCloseTo(10 / 11, 12);
  expect(result.parameterError).toBeCloseTo(2 * (10 / 11) ** 2, 12);
});
