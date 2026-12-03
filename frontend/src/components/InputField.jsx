import { useId } from "react";

export default function InputField({
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder = "",
    required = false,
    error,
    hint,
    className = "",
    id,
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

            <input
                id={fieldId}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                aria-invalid={Boolean(error)}
                aria-describedby={
                    error
                        ? `${fieldId}-error`
                        : hint
                        ? `${fieldId}-hint`
                        : undefined
                }
                className={`mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 ${
                    error
                        ? "border-red-600 focus:ring-red-600/30"
                        : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/30"
                } ${className}`}
                {...props}
            />

            {hint && !error && (
                <p
                    id={`${fieldId}-hint`}
                    className="mt-2 text-sm text-slate-600"
                >
                    {hint}
                </p>
            )}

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