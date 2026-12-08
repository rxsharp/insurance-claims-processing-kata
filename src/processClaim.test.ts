import { describe, expect, it } from 'vitest';
import { processClaim } from './processClaim';
import type { Claim, IncidentType, Policy } from './types';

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
  describe('policy must be active on the incidentDate', () => {
    it('rejects a claim before the policy startDate', () => {
      const claim = { ...exampleClaim, incidentDate: new Date('2022-12-31') };

      expect(processClaim(claim, examplePolicies)).toEqual({
        approved: false,
        payout: 0,
        reasonCode: 'POLICY_INACTIVE',
      });
    });

    it('rejects a claim after the policy endDate', () => {
      const claim = { ...exampleClaim, incidentDate: new Date('2024-01-02') };

      expect(processClaim(claim, examplePolicies)).toEqual({
        approved: false,
        payout: 0,
        reasonCode: 'POLICY_INACTIVE',
      });
    });

    it("checks the claim's policy, not another policy active on that date", () => {
      const claim = { ...exampleClaim, incidentDate: new Date('2022-12-31') };

      expect(processClaim(claim, [...examplePolicies].reverse())).toEqual({
        approved: false,
        payout: 0,
        reasonCode: 'POLICY_INACTIVE',
      });
    });
  });

  describe("incidentType must be included in the policy's coveredIncidents", () => {
    it('rejects a claim for an uncovered incidentType', () => {
      const uncoveredIncident: IncidentType = 'theft';
      const claim: Claim = { ...exampleClaim, incidentType: uncoveredIncident };

      expect(processClaim(claim, examplePolicies)).toEqual({
        approved: false,
        payout: 0,
        reasonCode: 'NOT_COVERED',
      });
    });
  });

  describe('payout equals amountClaimed minus deductible', () => {
    it('approves a claim and pays amountClaimed minus deductible', () => {
      expect(processClaim(exampleClaim, examplePolicies)).toEqual({
        approved: true,
        payout: 2500,
        reasonCode: 'APPROVED',
      });
    });
  });

  describe('payout of zero or less returns 0 with ZERO_PAYOUT', () => {
    it('rejects a claim where amountClaimed equals the deductible', () => {
      const claim = { ...exampleClaim, amountClaimed: 500 };

      expect(processClaim(claim, examplePolicies)).toEqual({
        approved: false,
        payout: 0,
        reasonCode: 'ZERO_PAYOUT',
      });
    });

    it('rejects a claim where amountClaimed is less than the deductible', () => {
      const claim = { ...exampleClaim, amountClaimed: 200 };

      expect(processClaim(claim, examplePolicies)).toEqual({
        approved: false,
        payout: 0,
        reasonCode: 'ZERO_PAYOUT',
      });
    });
  });

  describe('payout may not exceed the coverageLimit', () => {
    it('caps the payout at the coverageLimit', () => {
      const claim = { ...exampleClaim, amountClaimed: 15000 };

      expect(processClaim(claim, examplePolicies)).toEqual({
        approved: true,
        payout: 10000,
        reasonCode: 'APPROVED',
      });
    });
  });
});
