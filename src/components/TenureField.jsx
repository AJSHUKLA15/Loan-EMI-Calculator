import NumberField from "./NumberField";

export default function TenureField({ tenure, unit, error, onChange, onUnitChange }) {
  return (
    <div>
      <NumberField
        label={`Loan tenure (${unit})`}
        value={tenure}
        onChange={onChange}
        placeholder="Enter tenure"
        error={error}
        min={1}
        step={1}
      >
        <select
          aria-label="Tenure unit"
          value={unit}
          onChange={(event) => onUnitChange(event.target.value)}
          className="shrink-0 rounded-xl border border-slate-300 bg-white/80 px-3 py-3 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-500"
        >
          <option value="months">Month</option>
          <option value="years">Year</option>
        </select>
      </NumberField>

      {unit === "years" && !error && (
        <p className="mt-1 text-sm text-slate-600">
          {Number(tenure) * 12} months
        </p>
      )}
    </div>
  );
}
