---
name: solana-cost-sentinel
description: Review Solana transaction flows for compute-unit waste, priority-fee risk, rent exposure, account-lock contention, and mainnet cost regressions. Use when a founder or engineer asks whether a Solana action is expensive, scalable, underpriced, over-budgeted, or safe to ship from a cost perspective.
---

# Solana Cost Sentinel

Use this skill to produce a practical Solana transaction cost review. Stay evidence-driven: inspect code, logs, account metas, simulation output, or architecture notes before making claims.

Do not ask for private keys, seed phrases, wallet signatures, or live user funds. If the user provides sensitive data, tell them to remove it and continue from sanitized inputs.

## Routing

Start with the minimum context needed:

- For a quick go/no-go review, read `references/preflight.md`.
- For fee and rent modeling, read `references/fee-rent-model.md`.
- For writable account and parallelism concerns, read `references/account-locks.md`.
- For fixes and release hardening, read `references/optimization-playbook.md`.

Only load the deeper files that match the current task. If the user asks for a full report, read all four references.

## Inputs To Request Or Infer

Prefer available artifacts over questions. Useful inputs:

- transaction builder code
- Anchor instruction/account structs
- raw account metas
- `ComputeBudgetProgram` instructions
- simulation logs showing compute units consumed
- expected daily/monthly transaction volume
- known priority-fee policy
- rent/account-creation flows

## Report Contract

Return a concise report with:

1. Summary
2. Cost model
3. Findings table
4. Evidence
5. Fixes
6. Release checklist

For every finding include:

- Severity: critical, high, medium, low, info
- Confidence: high, medium, low
- Evidence: specific file/function/log/snippet
- Impact: lamports/SOL/user friction/throughput risk where possible
- Fix: a concrete next action

## Heuristics

Flag these patterns:

- hard-coded priority fees without network-condition notes
- excessive compute-unit limits far above simulated consumption
- missing compute-budget instructions for latency-sensitive flows
- rent-heavy flows that create accounts repeatedly
- user-facing actions that create multiple ATAs without warning
- too many writable accounts in hot paths
- shared global writable PDAs that serialize unrelated users
- missing cost regression checks in CI or release docs

## Output Tone

Be useful to a founder. Avoid academic filler. Make the tradeoffs clear enough that a PM, protocol engineer, and ops lead can all act on the report.
