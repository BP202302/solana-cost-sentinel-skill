# Fee And Rent Model

Solana user cost has different buckets. Do not merge them into one vague number.

## Buckets

- Base signature fees: recurring execution cost.
- Priority fees: variable cost for faster inclusion.
- Compute-unit budget: ceiling, not always actual spend.
- Rent exemption: one-time account funding unless account is closed and reclaimed.
- Token account creation: often a one-time onboarding cost per mint/owner pair.

## Review Steps

1. Count signatures.
2. Locate compute-unit limit and compute-unit price instructions.
3. Compare requested compute units with simulated consumption when available.
4. Count new accounts and ATAs.
5. Identify who pays rent.
6. Multiply recurring cost by expected user volume.

## Anti-Patterns

- Treating rent as a transaction fee.
- Assuming priority fee equals actual network need.
- Setting a very high compute-unit limit to hide unstable compute behavior.
- Creating temporary accounts and never closing them.
- Making every user action pay setup costs that could be preflighted or cached.

## Recommendation Language

Prefer:

- "Separate setup rent from recurring execution fees."
- "Simulate before setting the CU limit."
- "Set the CU limit to observed p95 plus margin, not a blanket maximum."
- "Make ATA/rent creation explicit in the UI."

Avoid:

- "This is cheap" without scale.
- "This is expensive" without a user-volume model.
