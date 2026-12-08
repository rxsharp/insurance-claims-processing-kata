import type { Claim, ClaimEvaluation, Policy } from './types';

export function processClaim(claim: Claim, policies: Policy[]): ClaimEvaluation {
  const policy = policies.find((p) => p.policyId === claim.policyId)!;

  if (claim.incidentDate < policy.startDate || claim.incidentDate > policy.endDate) {
    return { approved: false, payout: 0, reasonCode: 'POLICY_INACTIVE' };
  }

  if (!policy.coveredIncidents.includes(claim.incidentType)) {
    return { approved: false, payout: 0, reasonCode: 'NOT_COVERED' };
  }

  const payout = claim.amountClaimed - policy.deductible;
  if (payout <= 0) {
    return { approved: false, payout: 0, reasonCode: 'ZERO_PAYOUT' };
  }

  return {
    approved: true,
    payout: Math.min(payout, policy.coverageLimit),
    reasonCode: 'APPROVED',
  };
}
