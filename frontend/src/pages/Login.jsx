import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Button from "../components/Button";
import InputField from "../components/InputField";
import PasswordInput from "../components/PasswordInput";
import { validateLogin, hasErrors } from "../utils/validation";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAppContext();

    const [values, setValues] = useState({
        email: "",
        password: "",
        remember: false
    });

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    const features = [
        "See every application in one place",
        "Keep interview dates in view",
        "Know what to do next"
    ];

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setValues(previous => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value
        }));

        setErrors(previous => ({
            ...previous,
            [name]: ""
        }));

        setServerError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateLogin(values);

        setErrors(validationErrors);
        setServerError("");

        if (hasErrors(validationErrors)) {
            return;
        }

        try {
            setLoading(true);

            await login(values);

            const from = location.state?.from;

            navigate(
                from
                    ? `${from.pathname}${from.search || ""}${from.hash || ""}`
                    : "/dashboard",
                { replace: true }
            );
        } catch (error) {
            setServerError(
                error.message || "Unable to log in."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main id="main-content">
            <section className="overflow-hidden bg-gradient-to-b from-indigo-50 to-white">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8">

                    <div className="hidden lg:block">
                        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-700">
                            <span className="h-2 w-2 rounded-full bg-indigo-600" />
                            A smarter way to job hunt
                        </span>

                        <h2 className="mt-6 max-w-lg text-4xl leading-tight font-extrabold tracking-tight text-slate-900">
                            Pick up where you left off.
                        </h2>

                        <p className="mt-5 max-w-md text-lg leading-8 text-slate-600">
                            Your saved jobs, applications, and follow-ups are waiting for you.
                        </p>

                        <ul className="mt-8 space-y-4">
                            {features.map(feature => (
                                <li
                                    key={feature}
                                    className="flex items-center gap-3"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700"
                                    >
                                        ✓
                                    </span>

                                    <span className="font-semibold text-slate-800">
                                        {feature}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mx-auto w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-6 shadow-xl shadow-indigo-950/5 sm:p-8">

                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                            Welcome back
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Log in to see your saved jobs and applications.
                        </p>

                        {serverError && (
                            <div
                                role="alert"
                                className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                            >
                                {serverError}
                            </div>
                        )}

                        <form
                            onSubmit={handleSubmit}
                            noValidate
                            className="mt-8 space-y-5"
                        >
                            <InputField
                                label="Email address"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                value={values.email}
                                onChange={handleChange}
                                error={errors.email}
                                required
                            />

                            <PasswordInput
                                label="Password"
                                name="password"
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                value={values.password}
                                onChange={handleChange}
                                error={errors.password}
                                required
                            />

                            <div className="flex items-center justify-between gap-4">
                                <label className="flex items-center gap-2 text-sm text-slate-700">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={values.remember}
                                        onChange={handleChange}
                                        className="h-4 w-4 accent-indigo-600"
                                    />

                                    Remember me
                                </label>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setServerError(
                                            "Password recovery is not available in this demo."
                                        )
                                    }
                                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                                >
                                    Forgot password?
                                </button>
                            </div>

                            <Button
                                type="submit"
                                fullWidth
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Log in"}
                            </Button>
                        </form>

                        <p className="mt-6 text-center text-sm text-slate-600">
                            New to Careerify?{" "}

                            <Link
                                to="/register"
                                className="font-semibold text-indigo-600 hover:text-indigo-700"
                            >
                                Create an account
                            </Link>
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}