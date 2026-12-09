import { useId } from "react";

export default function NumberField({
  label,
  value,
  onChange,
  placeholder,
  error,
  min = 0,
  step = "any",
  inputRef,
  children,
}) {
  const id = useId();
  const showError = value !== "" && Boolean(error);

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="flex gap-2">
        <input
          id={id}
          ref={inputRef}
          type="number"
          min={min}
          step={step}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={showError}
          aria-describedby={showError ? `${id}-error` : undefined}
          className="w-full min-w-0 flex-1 rounded-xl border border-slate-300 bg-white/80 px-3.5 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-indigo-500 aria-invalid:border-red-500"
          required
        />
        {children}
      </div>

      {showError && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
