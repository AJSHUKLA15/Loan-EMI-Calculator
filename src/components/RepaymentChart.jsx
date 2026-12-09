export default function RepaymentChart({ principal, totalPayment }) {
  const principalPercent = Math.min(100, (principal / totalPayment) * 100);
  const interestPercent = 100 - principalPercent;

  return (
    <div className="mt-6 border-t border-white/15 pt-5">
      <p className="mb-3 text-xs font-medium text-slate-300">
        Repayment breakdown
      </p>

      <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-amber-300">
        <div className="h-full bg-cyan-400" style={{ width: `${principalPercent}%` }} />
      </div>

      <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs">
        <span className="text-cyan-300">Principal {principalPercent.toFixed(1)}%</span>
        <span className="text-amber-300">Interest {interestPercent.toFixed(1)}%</span>
      </div>
    </div>
  );
}
