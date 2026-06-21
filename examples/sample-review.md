# Sample Review

## Verdict

Ship with fixes.

## Top Risk

The flow creates an associated token account during the same transaction as the user action, but the UI labels the result as a normal transaction fee. This can make first-time users think the protocol is overcharging them.

## Findings

| Severity | Confidence | Finding | Evidence | Fix |
|---|---|---|---|---|
| Medium | High | First-time rent is mixed with recurring execution cost | Transaction builder includes ATA creation before swap instruction | Split setup and swap cost display |
| Low | Medium | CU limit is hard-coded | `setComputeUnitLimit({ units: 400000 })` with no simulation note | Add simulation-based p95 measurement |
| Medium | Medium | Shared writable config account may serialize users | Anchor account struct marks `global_config` mutable | Make config readonly or isolate hot writes |

## Release Checklist

- Capture simulation logs for first-time and repeat-user flows.
- Update UI copy to show rent separately.
- Add a cost regression note to release review.
