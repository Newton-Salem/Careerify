import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Button from "../components/Button";
import InputField from "../components/InputField";
import PasswordInput from "../components/PasswordInput";
import { validateRegister, hasErrors } from "../utils/validation";

export default function Register() {
    const navigate = useNavigate();
    const { register } = useAppContext();

    const [values, setValues] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        terms: false
    });

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    const features = [
        "Save jobs you like",
        "Track each application stage",
        "Stay on top of follow-ups"
    ];

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setValues(previous => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value
        }));

        setErrors(previous => ({
            ...previous,
            [name]: "",
            ...(name === "password"
                ? { confirmPassword: "" }
                : {})
        }));

        setServerError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateRegister(values);

        setErrors(validationErrors);
        setServerError("");

        if (hasErrors(validationErrors)) {
            return;
        }

        try {
            setLoading(true);

            await register({
                name: values.name,
                email: values.email,
                password: values.password
            });

            navigate("/dashboard", { replace: true });
        } catch (error) {
            setServerError(
                error.message || "Unable to create account."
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
                            Start organizing your job search.
                        </h2>

                        <p className="mt-5 max-w-md text-lg leading-8 text-slate-600">
                            Create an account and keep every opportunity and application in one place.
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
                            Create your account
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            It takes a minute. Then start saving jobs and tracking applications.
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
                                label="Full name"
                                name="name"
                                placeholder="Your full name"
                                autoComplete="name"
                                value={values.name}
                                onChange={handleChange}
                                error={errors.name}
                                required
                            />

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
                                placeholder="Create a password"
                                autoComplete="new-password"
                                value={values.password}
                                onChange={handleChange}
                                error={errors.password}
                                hint="Use at least 8 characters, including a number."
                                required
                            />

                            <PasswordInput
                                label="Confirm password"
                                name="confirmPassword"
                                placeholder="Repeat your password"
                                autoComplete="new-password"
                                value={values.confirmPassword}
                                onChange={handleChange}
                                error={errors.confirmPassword}
                                required
                            />

                            <div>
                                <label className="flex items-start gap-2 text-sm leading-6 text-slate-700">
                                    <input
                                        type="checkbox"
                                        name="terms"
                                        checked={values.terms}
                                        onChange={handleChange}
                                        required
                                        className="mt-1 h-4 w-4 accent-indigo-600"
                                    />

                                    <span>
                                        I agree to the{" "}
                                        <span className="font-semibold text-indigo-600">
                                            Terms of Service
                                        </span>
                                        {" "}and{" "}
                                        <span className="font-semibold text-indigo-600">
                                            Privacy Policy
                                        </span>.
                                    </span>
                                </label>

                                {errors.terms && (
                                    <p
                                        role="alert"
                                        className="mt-2 text-sm text-red-600"
                                    >
                                        {errors.terms}
                                    </p>
                                )}
                            </div>

                            <Button
                                type="submit"
                                fullWidth
                                disabled={loading}
                            >
                                {loading
                                    ? "Creating account..."
                                    : "Create account"}
                            </Button>
                        </form>

                        <p className="mt-6 text-center text-sm text-slate-600">
                            Already have an account?{" "}

                            <Link
                                to="/login"
                                className="font-semibold text-indigo-600 hover:text-indigo-700"
                            >
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}