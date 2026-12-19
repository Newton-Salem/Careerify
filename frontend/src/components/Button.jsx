export default function Button({
    children,
    type = "button",
    variant = "primary",
    size = "md",
    fullWidth = false,
    className = "",
    disabled = false,
    ...props
}) {
    const baseStyle =
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3.5"
    };

    const variants = {
        primary:
            "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700",
        secondary:
            "border border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-indigo-50",
        danger:
            "bg-red-600 text-white hover:bg-red-700"
    };

    return (
        <button
            type={type}
            disabled={disabled}
            className={`${baseStyle} ${sizes[size]} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}