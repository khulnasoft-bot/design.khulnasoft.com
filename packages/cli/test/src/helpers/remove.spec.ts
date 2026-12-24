import { removeDependencies } from '@helpers/remove';
import { describe, expect, it, vi } from 'vitest';

const exec = vi.hoisted(() => vi.fn(async () => ''));

vi.mock('@helpers/exec', () => ({
  exec,
}));

describe('removeDependencies', () => {
  it('uninstalls with the package manager command', async () => {
    await removeDependencies(
      ['@khulnasoft/react', '@khulnasoft/styles'],
      'pnpm',
    );
    await removeDependencies(['@khulnasoft/react'], 'npm');

    expect(exec).toHaveBeenNthCalledWith(
      1,
      'pnpm remove @khulnasoft/react @khulnasoft/styles',
    );
    expect(exec).toHaveBeenNthCalledWith(2, 'npm uninstall @khulnasoft/react');
  });
});
