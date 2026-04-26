import { describe, it, expect } from 'vitest';
import { checkEligibility } from '../lib/utils/eligibility';

describe('checkEligibility', () => {
  it('should return not-eligible-age if age is less than 18', () => {
    expect(checkEligibility(17, true, true)).toBe('not-eligible-age');
  });

  it('should return not-eligible-citizenship if not a citizen', () => {
    expect(checkEligibility(20, false, true)).toBe('not-eligible-citizenship');
  });

  it('should return need-registration if not registered', () => {
    expect(checkEligibility(20, true, false)).toBe('need-registration');
  });

  it('should return eligible if all criteria are met', () => {
    expect(checkEligibility(20, true, true)).toBe('eligible');
  });
});
