# Optimization Playbook

Use this when the review finds a cost or throughput issue.

## Compute

- Add simulation-based CU measurement to tests.
- Track p50/p95/p99 compute units for core flows.
- Set CU limit from measurements plus a clear safety margin.
- Remove unused account loads and redundant CPIs.
- Prefer smaller instruction paths over all-in-one transactions when setup is optional.

## Priority Fees

- Explain the fee policy in code comments or release docs.
- Avoid static fee values with no owner.
- Add environment-specific fee configuration.
- Consider a latency tier: default, urgent, and max cap.

## Rent

- Show account creation costs to users before submission.
- Reuse ATAs and PDAs where appropriate.
- Close temporary accounts and reclaim lamports.
- Split "first-time setup" from "repeat action" estimates.

## Account Locks

- Reduce writable account sets.
- Move global writes out of hot user paths.
- Shard shared state when parallel user throughput matters.
- Add lock-contention notes to high-volume release docs.

## Release Checklist

- Simulation evidence captured.
- CU limit justified.
- Priority fee policy documented.
- Rent costs separated from recurring costs.
- Writable account set reviewed.
- User-facing cost copy updated.
- CI or release checklist includes cost regression review.
