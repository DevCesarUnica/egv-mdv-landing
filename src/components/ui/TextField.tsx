import type { HTMLInputTypeAttribute } from "react";

interface TextFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string | null;
  placeholder?: string;
  type?: HTMLInputTypeAttribute;
  inputMode?: "text" | "tel" | "numeric";
  prefix?: string;
  required?: boolean;
}

export function TextField({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  type = "text",
  inputMode,
  prefix,
  required,
}: TextFieldProps) {
  const id = `field-${name}`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-display text-sm font-semibold text-navy-900/70">
        {label}
        {required && <span className="text-gold-deep"> *</span>}
      </label>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-navy-900/40">
            {prefix}
          </span>
        )}
        <input
          id={id}
          name={name}
          type={type}
          inputMode={inputMode}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-invalid={!!error}
          className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-navy-900 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/25 ${
            prefix ? "pl-10" : ""
          } ${error ? "border-red-400" : "border-navy-900/10 focus:border-gold"}`}
        />
      </div>
      {error && <span className="text-xs font-medium text-red-500">{error}</span>}
    </div>
  );
}
