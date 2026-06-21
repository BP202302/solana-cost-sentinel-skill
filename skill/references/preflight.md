# Preflight Review

Use this first when the user wants a fast assessment.

## Minimum Checks

1. Identify the user action.
2. Identify the transaction count needed for that action.
3. Identify all account creations.
4. Identify all `ComputeBudgetProgram` instructions.
5. Identify writable accounts and shared PDAs.
6. Separate recurring fees from one-time rent.

## Fast Findings

Look for:

- A transaction that creates accounts and performs the core action in one path without warning the user.
- A high compute-unit limit with no simulation evidence.
- A fixed priority fee that is likely stale.
- More writable shared accounts than needed.
- Instructions that can be split into setup and execution transactions.

## Fast Output

Use this format:

```text
Verdict: ship / ship with fixes / do not ship
Top risk:
Expected recurring cost:
Expected one-time cost:
Largest unknown:
Next test:
```

If a cost cannot be computed from the inputs, say what evidence is missing instead of inventing a number.
