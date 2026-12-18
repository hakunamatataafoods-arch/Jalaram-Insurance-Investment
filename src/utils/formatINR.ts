/**
 * Indian Rupee formatting helpers (Lakhs / Crores & en-IN grouping).
 */

export function formatExactINR(amount: number): string {
  const rounded = Math.round(amount);
  return `₹${rounded.toLocaleString('en-IN')}`;
}

export function formatLakhsCrores(amount: number): string {
  if (amount >= 10_000_000) {
    const crores = amount / 10_000_000;
    return `₹${crores.toFixed(crores >= 10 ? 1 : 2)} Cr`;
  }
  if (amount >= 100_000) {
    const lakhs = amount / 100_000;
    return `₹${lakhs.toFixed(lakhs >= 10 ? 1 : 2)} Lakh`;
  }
  return formatExactINR(amount);
}

export function formatLakhsCroresLong(amount: number): string {
  if (amount >= 10_000_000) {
    const crores = amount / 10_000_000;
    return `₹${crores.toFixed(2)} Crore`;
  }
  if (amount >= 100_000) {
    const lakhs = amount / 100_000;
    return `₹${lakhs.toFixed(2)} Lakh`;
  }
  return formatExactINR(amount);
}

export interface YearProjection {
  year: number;
  invested: number;
  fdValue: number;
  sipValue: number;
}

/**
 * Standard Indian beginning-of-month SIP future value calculation:
 * FV = P * (((1 + r)^n - 1) / r) * (1 + r)
 */
export function calculateMonthlyCompounding(
  monthlyAmount: number,
  years: number,
  annualRatePercent: number
): number {
  const months = years * 12;
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return monthlyAmount * months;
  return monthlyAmount * (((Math.pow(1 + r, months) - 1) / r) * (1 + r));
}

export function generateYearlyProjection(
  monthlyAmount: number,
  years: number,
  sipRatePercent: number,
  fdRatePercent = 6.5
): YearProjection[] {
  const data: YearProjection[] = [];
  for (let yr = 1; yr <= years; yr++) {
    data.push({
      year: yr,
      invested: monthlyAmount * yr * 12,
      fdValue: calculateMonthlyCompounding(monthlyAmount, yr, fdRatePercent),
      sipValue: calculateMonthlyCompounding(monthlyAmount, yr, sipRatePercent),
    });
  }
  return data;
}
