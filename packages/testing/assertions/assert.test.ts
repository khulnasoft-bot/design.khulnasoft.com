import { describe, expect, it } from 'vitest';
import {
  AssertionError,
  assert,
  assertDefined,
  invariant,
} from './assert.js';

describe('assertions', () => {
  it('accepts valid conditions', () => {
    expect(() => assert(true)).not.toThrow();
  });

  it('throws on invalid conditions', () => {
    expect(() => assert(false)).toThrow(AssertionError);
  });

  it('asserts defined values', () => {
    const value: string | undefined = 'hello';

    assertDefined(value);

    expect(value.toUpperCase()).toBe('HELLO');
  });

  it('checks invariants', () => {
    expect(() => invariant(1 === 1)).not.toThrow();
    expect(() => invariant(false)).toThrow('Invariant violated');
  });
});
