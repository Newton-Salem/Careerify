import { useState } from "react";
import InputField from "./InputField";

export default function PasswordInput(props) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div>
            <InputField
                {...props}
                type={showPassword ? "text" : "password"}
            />

            <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-pressed={showPassword}
                className="mt-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
                {showPassword ? "Hide password" : "Show password"}
            </button>
        </div>
    );
}