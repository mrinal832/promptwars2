export function checkEligibility(age: number, isCitizen: boolean, isRegistered: boolean) {
  if (age < 18) return "not-eligible-age";
  if (!isCitizen) return "not-eligible-citizenship";
  if (!isRegistered) return "need-registration";
  return "eligible";
}
