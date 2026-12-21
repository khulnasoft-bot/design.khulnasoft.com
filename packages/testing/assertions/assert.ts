export class AssertionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AssertionError';
  }
}

export function assert(
  condition: unknown,
  message = 'Assertion failed',
): asserts condition {
  if (!condition) {
    throw new AssertionError(message);
  }
}

export function assertDefined<T>(
  value: T | null | undefined,
  message = 'Value must be defined',
): asserts value is T {
  assert(value !== null && value !== undefined, message);
}

export function assertNever(
  value: never,
  message = 'Unexpected value',
): never {
  throw new AssertionError(`${message}: ${String(value)}`);
}

export function invariant(
  condition: unknown,
  message = 'Invariant violated',
): asserts condition {
  assert(condition, message);
}
