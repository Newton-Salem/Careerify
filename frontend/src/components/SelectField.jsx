import { useId } from "react";

export default function SelectField({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  required = false,
  error,
  id,
  className = "",
  ...props
}) {
    const generatedId = useId();
    const fieldId = id || generatedId;

    return (
        <div>
            <label
                htmlFor={fieldId}
                className="block text-sm font-semibold text-slate-800"
            >
                {label}

                {required && (
                    <span className="ml-1 text-red-600" aria-hidden="true">
                        *
                    </span>
                )}
            </label>

            <select
                id={fieldId}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${fieldId}-error` : undefined}
                className={`mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 ${
                    error
                        ? "border-red-600 focus:ring-red-600/30"
                        : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/30"
                } ${className}`}
                {...props}
            >
                <option value="">{placeholder}</option>

                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            {error && (
                <p
                    id={`${fieldId}-error`}
                    role="alert"
                    className="mt-2 text-sm text-red-600"
                >
                    {error}
                </p>
            )}
        </div>
    );
}