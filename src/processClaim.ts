import type { Claim, ClaimEvaluation, Policy } from './types';

export function processClaim(claim: Claim, policies: Policy[]): ClaimEvaluation {
  const policy = policies.find((p) => p.policyId === claim.policyId)!;

  if (claim.incidentDate < policy.startDate || claim.incidentDate > policy.endDate) {
    return { approved: false, payout: 0, reasonCode: 'POLICY_INACTIVE' };
  }

  throw new Error('Not implemented');
}
