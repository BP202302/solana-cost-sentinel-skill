# Transaction Cost Review Command

Use Solana Cost Sentinel to review this Solana transaction flow.

Required output:

1. Verdict
2. Cost model
3. Findings table
4. Evidence
5. Fix plan
6. Release checklist

Inputs to inspect:

- transaction builder
- account metas
- Anchor account constraints
- simulation logs
- compute-budget instructions
- expected user volume

Rules:

- Do not ask for private keys or wallet signatures.
- Separate rent from recurring transaction fees.
- Do not invent numeric costs when evidence is missing.
- Prefer concrete code or release-process fixes over generic advice.
