
const LOAN_LIMITS = {
  maxAmount: 1_000_000_000,
  maxInterestRate: 100,
  maxTenureMonths: 480,
};

const isNumber = (value) =>
  (typeof value === "number" || typeof value === "string") &&
  String(value).trim() !== "" &&
  Number.isFinite(Number(value));

export function calculateEmi(amount, annualRate, tenure, unit = "months") {
  const principal = Number(amount);
  const yearlyRate = Number(annualRate);
  const duration = Number(tenure);
  const months = unit === "years" ? duration * 12 : duration;

  const errors = {};

  // Validate loan amount
  if (!isNumber(amount) || principal <= 0) {
    errors.amount = "Enter a loan amount greater than zero.";
  } else if (principal > LOAN_LIMITS.maxAmount) {
    errors.amount = "Loan amount cannot exceed 100 crore.";
  }

  // Validate annual interest rate
  if (!isNumber(annualRate) || yearlyRate < 0) {
    errors.rate = "Enter an interest rate of zero or higher.";
  } else if (yearlyRate > LOAN_LIMITS.maxInterestRate) {
    errors.rate = "Interest rate cannot exceed 100%.";
  }

  // Validate loan tenure
  if (
    !isNumber(tenure) ||
    !Number.isSafeInteger(duration) ||
    duration <= 0 ||
    !Number.isSafeInteger(months) ||
    !["months", "years"].includes(unit)
  ) {
    errors.tenure = "Enter a valid positive whole-number tenure.";
  } else if (months > LOAN_LIMITS.maxTenureMonths) {
    errors.tenure =
      unit === "years"
        ? "Loan tenure cannot exceed 40 years."
        : "Loan tenure cannot exceed 480 months.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const monthlyRate = yearlyRate / 1200;

  // Keep the calculation accurate at very low interest rates.
  const emi =
    monthlyRate === 0
      ? principal / months
      : principal *
        (monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate)));

  const totalPayment =
    monthlyRate === 0 ? principal : emi * months;

  if (!Number.isFinite(emi) || !Number.isFinite(totalPayment) || emi <= 0) {
    return {
      errors: {
        calculation: "These values are outside the supported range.",
      },
    };
  }

  return {
    errors,
    emi,
    totalPayment,
    totalInterest: Math.max(0, totalPayment - principal),
    months,
  };
}
