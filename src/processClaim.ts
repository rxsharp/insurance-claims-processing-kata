import type { Claim, ClaimEvaluation, Policy } from './types';

export function processClaim(claim: Claim, policies: Policy[]): ClaimEvaluation {
  throw new Error('Not implemented');
}
