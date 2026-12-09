
import RepaymentChart from "./RepaymentChart";

export default function LoanResults({ principal, result, formatter }) {
  const { errors, emi, totalInterest, totalPayment } = result;

  const isValid = Object.keys(errors).length === 0;

  const formatMoney = (value) =>
    isValid ? formatter.format(value) : "—";

  const summary = [
    ["Principal amount", principal],
    ["Total interest", totalInterest],
    ["Total repayment", totalPayment],
  ];

  return (
    <div className="min-w-0 rounded-2xl bg-slate-900 p-5 text-white shadow-lg sm:p-6">
      <div aria-live="polite" aria-atomic="true">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-300">
            Monthly EMI
          </p>

          <p className="ml-auto min-w-0 wrap-anywhere text-right text-2xl font-bold tracking-tight text-cyan-300 tabular-nums sm:text-3xl">
            {formatMoney(emi)}
          </p>
        </div>

        <dl className="mt-5 space-y-3 border-t border-white/15 pt-5 text-sm">
          {summary.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-wrap justify-between gap-x-3 gap-y-1"
            >
              <dt className="text-slate-300">{label}</dt>

              <dd className="ml-auto min-w-0 max-w-full wrap-anywhere text-right font-semibold tabular-nums">
                {formatMoney(value)}
              </dd>
            </div>
          ))}
        </dl>

        {!isValid && (
          <p className="mt-5 text-sm text-slate-300">
            {errors.calculation ||
              "Enter valid loan details to see your estimate."}
          </p>
        )}
      </div>

      {isValid && (
        <RepaymentChart
          principal={principal}
          totalPayment={totalPayment}
        />
      )}
    </div>
  );
}
