import NumberField from "./NumberField";
import TenureField from "./TenureField";

export default function LoanForm({ values, errors, currencySymbol, amountRef, onChange, onClear }) {
  const { amount, rate, tenure, unit } = values;
  const isEmpty = 
    amount === "" &&
    rate === "" &&
    tenure === "" &&
    unit === "months";

  return (
    <div className="space-y-5">
      <NumberField
        label={`Loan amount (${currencySymbol})`}
        value={amount}
        onChange={(value) => onChange("amount", value)}
        placeholder="Enter loan amount"
        error={errors.amount}
        inputRef={amountRef}
      />

      <NumberField
        label="Annual interest rate (%)"
        value={rate}
        onChange={(value) => onChange("rate", value)}
        placeholder="Enter interest rate"
        error={errors.rate}
      />

      <TenureField
        tenure={tenure}
        unit={unit}
        error={errors.tenure}
        onChange={(value) => onChange("tenure", value)}
        onUnitChange={(value) => onChange("unit", value)}
      />

      <button
        type="button"
        onClick={onClear}
        disabled={isEmpty}
        className="w-full cursor-pointer rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-indigo-500
        disabled:cursor-not-allowed disabled:opacity-50"
      >
        Clear All
      </button>
    </div>
  );
}
