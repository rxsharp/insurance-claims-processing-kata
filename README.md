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

_To be filled in as the implementation progresses._

## With More Time

_To be filled in before submission._
