
import { useId, useRef, useState } from "react";
import { calculateEmi } from "../utils/calculateEmi";
import LoanForm from "./LoanForm";
import LoanResults from "./LoanResults";

const initialValues = {
  amount: "",
  rate: "",
  tenure: "",
  unit: "months",
};

export default function LoanEmiCalculator({
  currency = "INR",
  locale = "en-IN",
}) {
  const [values, setValues] = useState(initialValues);
  const amountRef = useRef(null);
  const titleId = useId();

  const { amount, rate, tenure, unit } = values;

  const result = calculateEmi(amount, rate, tenure, unit);

  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  });

  const symbol =
    formatter.formatToParts(0)
      .find((part) => part.type === "currency")?.value ?? currency;

  function updateField(name, value) {
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  function clearAll() {
    setValues(initialValues);
    amountRef.current?.focus();
  }

  return (
    <section
      aria-labelledby={titleId}
      className="mx-auto w-full max-w-4xl rounded-3xl border border-white/80 bg-white/75 p-5 shadow-xl shadow-indigo-950/10 backdrop-blur-xl sm:p-8"
    >
      <header className="mb-7 text-center">
        <h1
          id={titleId}
          className="text-2xl font-semibold uppercase tracking-tight text-slate-900 sm:text-3xl"
        >
          Loan EMI Calculator
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Estimate your monthly payments and the total cost of your loan.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 md:items-start">
        <LoanForm
          values={values}
          errors={result.errors}
          currencySymbol={symbol}
          amountRef={amountRef}
          onChange={updateField}
          onClear={clearAll}
        />

        <LoanResults
          principal={Number(amount)}
          result={result}
          formatter={formatter}
        />
      </div>
    </section>
  );
}