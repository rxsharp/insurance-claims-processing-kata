# Insurance Claims Processing Kata

TypeScript take-home kata that evaluates insurance claims against policy rules using test-driven development.

## Business Rules

- The policy must be active on the `incidentDate`
- The `incidentType` must be included in the policy's `coveredIncidents`
- Payout = `amountClaimed` - `deductible`
- If payout is zero or negative, return `0` with `reasonCode: ZERO_PAYOUT`
- The payout may not exceed the `coverageLimit`

## Setup

```bash
npm install
```

## Scripts

```bash
npm test          # run tests once
npm run test:watch
npm run typecheck
```

## Decisions / Trade-offs

- Dates are calendar dates in a single timezone (UTC); `new Date('YYYY-MM-DD')` parses as UTC midnight. In production I'd use a date-only type instead of `Date`.
- A policy is active on its `startDate` and `endDate` (inclusive).
- Monetary amounts are whole dollars stored as `number`. In production I'd use integer cents or a decimal type to avoid floating-point rounding.
- Every claim's `policyId` is assumed to exist in the provided policies.

## With More Time

- Add a `POLICY_NOT_FOUND` reason code for claims referencing an unknown policy.
- Validate inputs (negative amounts, invalid dates, duplicate policy IDs).
