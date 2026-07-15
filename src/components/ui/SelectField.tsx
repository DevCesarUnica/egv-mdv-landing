interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string | null;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
}

export function SelectField({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  options,
  placeholder = "Selecione...",
  required,
}: SelectFieldProps) {
  const id = `field-${name}`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-display text-sm font-semibold text-navy-900/70">
        {label}
        {required && <span className="text-gold-deep"> *</span>}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-navy-900 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/25 ${
          error ? "border-red-400" : "border-navy-900/10 focus:border-gold"
        } ${value === "" ? "text-navy-900/40" : ""}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-navy-900">
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs font-medium text-red-500">{error}</span>}
    </div>
  );
}
