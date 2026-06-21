# Account Lock Contention

Solana throughput is often limited by writable account overlap, not just compute.

## What To Inspect

- Account metas for each instruction.
- Anchor `#[account(mut)]` declarations.
- Shared PDAs such as global config, pool state, vault authority, or queue accounts.
- Whether user-specific state can be isolated.
- Whether read-only accounts are incorrectly marked writable.

## Red Flags

- A single global writable PDA in every user transaction.
- Pool or market state marked writable for read-only checks.
- Admin/config accounts written in normal user paths.
- Hot queues that serialize unrelated users.
- Multiple instructions writing the same account when only one needs mutation.

## Review Questions

- Which accounts are always writable?
- Which accounts are user-specific?
- Which accounts can be readonly?
- Can independent users execute in parallel?
- Can setup/state updates be moved out of the hot path?

## Suggested Fixes

- Make static config readonly.
- Split admin state changes from user execution.
- Use user-scoped PDAs for per-user accounting.
- Batch or shard shared queues.
- Document lock expectations for high-volume flows.
