const WEEKS_PER_MONTH = 4.33;

// Midpoint of a one-process system on the pricing page, used for an indicative payback only.
export const STARTER_SETUP = 45000;

export function calculateCost(inputs) {
  const people = Math.max(0, Number(inputs.people) || 0);
  const hoursPerWeek = Math.max(0, Number(inputs.hoursPerWeek) || 0);
  const hourlyCost = Math.max(0, Number(inputs.hourlyCost) || 0);
  const errorsPerMonth = Math.max(0, Number(inputs.errorsPerMonth) || 0);
  const errorCost = Math.max(0, Number(inputs.errorCost) || 0);
  const recoveredShare = Math.min(1, Math.max(0, Number(inputs.recoveredShare) || 0));

  const adminHoursPerMonth = people * hoursPerWeek * WEEKS_PER_MONTH;
  const labourCostPerMonth = adminHoursPerMonth * hourlyCost;
  const errorCostPerMonth = errorsPerMonth * errorCost;
  const monthlyCost = labourCostPerMonth + errorCostPerMonth;

  const monthlySaving = monthlyCost * recoveredShare;
  const paybackMonths = monthlySaving > 0 ? STARTER_SETUP / monthlySaving : null;

  return {
    adminHoursPerMonth,
    adminHoursPerYear: adminHoursPerMonth * 12,
    labourCostPerMonth,
    errorCostPerMonth,
    monthlyCost,
    annualCost: monthlyCost * 12,
    annualSaving: monthlySaving * 12,
    paybackMonths,
  };
}

const randFormatter = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
  maximumFractionDigits: 0,
});

export const formatRand = (value) => randFormatter.format(Math.round(value));
export const formatNumber = (value) => new Intl.NumberFormat('en-ZA').format(Math.round(value));
