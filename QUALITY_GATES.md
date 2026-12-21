# TypeScript Quality Gates

## Mandatory checks

1. Formatting
2. Linting
3. TypeScript type checking
4. Unit tests
5. Assertion tests
6. Production build

## Rules

- No unexplained explicit any.
- No non-null assertions.
- No floating promises.
- No unused variables.
- No debugger statements.
- No unchecked external inputs.
- Runtime validation required at trust boundaries.
- Assertions must not have side effects.

## CI policy

All mandatory quality gates must pass before merging.
