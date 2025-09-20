// src/decision.ts
export type Decision = "APPROVE" | "DENY" | "REFER";

export function decideLoan(
  creditScore: number,
  income: number,
  collateral: boolean
): Decision {
  if (creditScore >= 700 && income >= 3000) return "APPROVE";
  if (creditScore >= 650 && income >= 2000 && collateral) return "APPROVE";
  if (creditScore < 600) return "DENY";
  if (creditScore >= 600 && creditScore <= 649) return "REFER";
  return "DENY";
}
