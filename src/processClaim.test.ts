import { describe, it } from 'vitest';
import type { Claim, Policy } from './types';

const examplePolicies: Policy[] = [
  {
    policyId: 'POL123',
    startDate: new Date('2023-01-01'),
    endDate: new Date('2024-01-01'),
    deductible: 500,
    coverageLimit: 10000,
    coveredIncidents: ['accident', 'fire'],
  },
  {
    policyId: 'POL456',
    startDate: new Date('2022-06-01'),
    endDate: new Date('2025-06-01'),
    deductible: 250,
    coverageLimit: 50000,
    coveredIncidents: ['accident', 'theft', 'fire', 'water damage'],
  },
];

const exampleClaim: Claim = {
  policyId: 'POL123',
  incidentType: 'fire',
  incidentDate: new Date('2023-06-15'),
  amountClaimed: 3000,
};

describe('processClaim', () => {
  it.todo('policy must be active on the incidentDate');
  it.todo("incidentType must be included in the policy's coveredIncidents");
  it.todo('payout equals amountClaimed minus deductible');
  it.todo('returns payout 0 with ZERO_PAYOUT when payout is zero or negative');
  it.todo('payout may not exceed the coverageLimit');
});
