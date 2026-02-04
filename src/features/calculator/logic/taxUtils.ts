import type { TaxBracket, TaxCalculationResult } from "../types";

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export const calculateTax = (
  salary: number,
  brackets: TaxBracket[],
): TaxCalculationResult => {
  if (salary <= 0) {
    return { totalTax: 0, effectiveRate: 0, taxPerBand: [] };
  }

  let totalTax = 0;
  const taxPerBand: TaxCalculationResult["taxPerBand"] = [];

  const sortedBrackets = [...brackets].sort((a, b) => a.min - b.min);

  for (const bracket of sortedBrackets) {
    const { min, max, rate } = bracket;

    if (salary <= min) break;

    const taxableMax = max ? Math.min(salary, max) : salary;
    const taxableAmount = taxableMax - min;

    const taxForBracket = taxableAmount * rate;
    totalTax += taxForBracket;

    taxPerBand.push({
      band: `${formatCurrency(min)} - ${max ? formatCurrency(max) : "Unknown"}`,
      taxAmount: taxForBracket,
      rate: rate,
    });
  }

  return {
    totalTax,
    effectiveRate: totalTax / salary,
    taxPerBand,
  };
};
