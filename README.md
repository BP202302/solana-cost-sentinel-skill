# Solana Cost Sentinel Skill

Solana Cost Sentinel is an AI skill for founders and engineers who need a practical review of transaction costs before shipping to mainnet. It helps a coding agent inspect compute-unit usage, priority-fee assumptions, rent exposure, account-lock contention, and operational cost regressions in Solana apps.

The skill is designed for the Solana AI Kit bounty. It follows the kit-style shape: a `skill/` folder with a progressive `SKILL.md` entry point, focused reference files, optional `agents/`, `commands/`, `rules/`, an installer, and a validation script.

## Problem

Solana teams often optimize for "it works" and discover cost problems late:

- priority fees are hard-coded or mispriced
- transactions request excessive compute units
- account creation/rent costs are hidden in onboarding flows
- writable accounts create avoidable lock contention
- cost changes are not tracked across releases

This skill gives an AI agent a repeatable way to review those issues without pretending to run a live validator or requiring private keys.

## What It Does

- Builds a transaction cost review from source code, logs, simulations, or user-provided snippets.
- Separates one-time rent costs from recurring execution fees.
- Flags compute-budget anti-patterns and priority-fee assumptions.
- Reviews writable account sets for contention risk.
- Produces founder-readable recommendations with severity, confidence, evidence, and next action.
- Keeps context loading progressive so agents only read deeper references when needed.

## Install

Copy this repository into a skills-enabled environment:

```bash
node install.js --target ./skills
```

This creates:

```text
./skills/solana-cost-sentinel/
```

For manual installation, copy the `skill/`, `commands/`, `agents/`, and `rules/` folders into the destination skill directory.

## Usage

Ask your agent:

```text
Use Solana Cost Sentinel to review this transaction flow before mainnet.
```

Or use the included command prompt:

```text
commands/tx-cost-review.md
```

Recommended inputs:

- transaction builder code
- simulation logs
- `ComputeBudgetProgram` settings
- account metas or Anchor account structs
- expected transaction volume
- target user action, such as swap, mint, claim, deposit, withdraw, or rebalance

## Output Format

The skill returns:

- summary
- findings
- cost model
- compute-unit review
- priority-fee review
- rent and account-creation review
- account-lock contention review
- release checklist

Each finding includes severity, confidence, evidence, and a concrete fix.

## Validation

Run:

```bash
npm test
```

The validator checks that all routed references exist, the package has a license, and the skill structure stays compatible with progressive loading.

## Scope and Safety

This skill does not ask for seed phrases, private keys, wallet signatures, or live account control. It works from code and public/non-sensitive diagnostics.

## License

MIT
