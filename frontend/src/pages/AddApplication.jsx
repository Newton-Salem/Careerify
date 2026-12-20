import { useState } from "react";
import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import { useAppContext } from "../context/AppContext";
import Button from "../components/Button";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import {
    validateApplication,
    hasErrors
} from "../utils/validation";
import { useToast } from "../context/ToastContext";

const initialValues = {
    jobTitle: "",
    company: "",
    location: "",
    employmentType: "",
    salary: "",
    jobUrl: "",
    status: "",
    appliedDate: "",
    contactEmail: "",
    followUpDate: "",
    notes: ""
};

const employmentTypes = [
    { value: "full-time", label: "Full-time" },
    { value: "remote", label: "Remote" },
    { value: "internship", label: "Internship" },
    { value: "contract", label: "Contract" }
];

const statuses = [
    { value: "Saved", label: "Saved" },
    { value: "Applied", label: "Applied" },
    { value: "Interviewing", label: "Interviewing" },
    { value: "Offered", label: "Offered" },
    { value: "Rejected", label: "Rejected" },
    { value: "Closed", label: "Closed" }
];

export default function AddApplication() {
    const { id } = useParams();

    const {
        applications,
        addApplication,
        updateApplication
    } = useAppContext();

    const isEditing = Boolean(id);

    const application = isEditing
        ? applications.find(
            item => String(item.id) === String(id)
        )
        : null;

    if (isEditing && !application) {
        return (
            <main className="mx-auto max-w-3xl px-5 py-16 text-center">
                <h1 className="text-3xl font-bold text-slate-900">
                    Application not found
                </h1>

                <p className="mt-3 text-slate-600">
                    This application does not exist.
                </p>

                <Link
                    to="/application-pipeline"
                    className="mt-5 inline-block font-semibold text-indigo-600"
                >
                    Back to pipeline
                </Link>
            </main>
        );
    }

    return (
        <ApplicationForm
            key={id || "new"}
            application={application}
            isEditing={isEditing}
            addApplication={addApplication}
            updateApplication={updateApplication}
        />
    );
}

function ApplicationForm({
    application,
    isEditing,
    addApplication,
    updateApplication
}) {
    const navigate = useNavigate();
    const toast = useToast();

    const [values, setValues] = useState(() =>
        Object.fromEntries(
            Object.entries(initialValues).map(
                ([key, value]) => [
                    key,
                    String(application?.[key] ?? value)
                ]
            )
        )
    );

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setValues(previous => ({
            ...previous,
            [name]: value
        }));

        setErrors(previous => ({
            ...previous,
            [name]: ""
        }));

        setServerError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const validationErrors =
            validateApplication(values);

        setErrors(validationErrors);
        setServerError("");

        if (hasErrors(validationErrors)) {
            return;
        }

        const applicationData = Object.fromEntries(
            Object.entries(values).map(
                ([key, value]) => [key, value.trim()]
            )
        );

        try {
            setLoading(true);

            if (isEditing) {
                await updateApplication(
                    application.id,
                    applicationData
                );
            } else {
                await addApplication(applicationData);
            }
            toast.success(
                isEditing ? "Application updated" : "Application added"
            );

            navigate("/application-pipeline");
        } catch (error) {
            toast.error(error.message || "Unable to save application.");
            setServerError(
                error.message || "Unable to save application."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main id="main-content">
            <section className="bg-gradient-to-b from-indigo-50 to-white">
                <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">

                    <Link
                        to="/application-pipeline"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                        <span aria-hidden="true">←</span>
                        Back to pipeline
                    </Link>

                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        {isEditing
                            ? "Edit application"
                            : "Add application"}
                    </h1>

                    <p className="mt-3 leading-7 text-slate-600">
                        {isEditing
                            ? "Update your job application details."
                            : "Save the details of a job you applied for or want to follow up on."}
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
                        className="mt-10 space-y-8"
                    >
                        <fieldset className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

                            <legend className="px-2 text-lg font-bold text-slate-900">
                                Job details
                            </legend>

                            <div className="mt-4 grid gap-5 sm:grid-cols-2">

                                <InputField
                                    label="Job title"
                                    name="jobTitle"
                                    placeholder="Frontend Developer"
                                    value={values.jobTitle}
                                    onChange={handleChange}
                                    error={errors.jobTitle}
                                    required
                                />

                                <InputField
                                    label="Company name"
                                    name="company"
                                    placeholder="Company name"
                                    value={values.company}
                                    onChange={handleChange}
                                    error={errors.company}
                                    required
                                />

                                <InputField
                                    label="Location"
                                    name="location"
                                    placeholder="Cairo, Egypt or Remote"
                                    value={values.location}
                                    onChange={handleChange}
                                />

                                <SelectField
                                    label="Employment type"
                                    name="employmentType"
                                    placeholder="Select a type"
                                    options={employmentTypes}
                                    value={values.employmentType}
                                    onChange={handleChange}
                                    error={errors.employmentType}
                                    required
                                />

                                <InputField
                                    label="Salary range"
                                    name="salary"
                                    placeholder="e.g. 20,000 - 30,000 EGP"
                                    value={values.salary}
                                    onChange={handleChange}
                                />

                                <InputField
                                    label="Job posting link"
                                    name="jobUrl"
                                    type="url"
                                    placeholder="https://"
                                    value={values.jobUrl}
                                    onChange={handleChange}
                                    error={errors.jobUrl}
                                />
                            </div>
                        </fieldset>

                        <fieldset className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

                            <legend className="px-2 text-lg font-bold text-slate-900">
                                Application progress
                            </legend>

                            <div className="mt-4 grid gap-5 sm:grid-cols-2">

                                <SelectField
                                    label="Status"
                                    name="status"
                                    placeholder="Select a status"
                                    options={statuses}
                                    value={values.status}
                                    onChange={handleChange}
                                    error={errors.status}
                                    required
                                />

                                <InputField
                                    label="Date applied"
                                    name="appliedDate"
                                    type="date"
                                    value={values.appliedDate}
                                    onChange={handleChange}
                                    error={errors.appliedDate}
                                />

                                <InputField
                                    label="Contact email"
                                    name="contactEmail"
                                    type="email"
                                    placeholder="recruiter@company.com"
                                    value={values.contactEmail}
                                    onChange={handleChange}
                                    error={errors.contactEmail}
                                />

                                <InputField
                                    label="Follow-up date"
                                    name="followUpDate"
                                    type="date"
                                    value={values.followUpDate}
                                    onChange={handleChange}
                                    error={errors.followUpDate}
                                />
                            </div>

                            <div className="mt-5">
                                <label
                                    htmlFor="notes"
                                    className="block text-sm font-semibold text-slate-800"
                                >
                                    Interview notes
                                </label>

                                <textarea
                                    id="notes"
                                    name="notes"
                                    rows={5}
                                    maxLength={500}
                                    value={values.notes}
                                    onChange={handleChange}
                                    placeholder="Questions asked, people you met, things to prepare"
                                    aria-invalid={Boolean(errors.notes)}
                                    aria-describedby="notes-hint"
                                    className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                                />

                                <div
                                    id="notes-hint"
                                    className="mt-2 flex justify-between text-sm text-slate-600"
                                >
                                    <span>
                                        Up to 500 characters.
                                    </span>

                                    <span>
                                        {values.notes.length}/500
                                    </span>
                                </div>

                                {errors.notes && (
                                    <p
                                        role="alert"
                                        className="mt-2 text-sm text-red-600"
                                    >
                                        {errors.notes}
                                    </p>
                                )}
                            </div>
                        </fieldset>

                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                            <Button
                                variant="secondary"
                                onClick={() =>
                                    navigate("/application-pipeline")
                                }
                                disabled={loading}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                disabled={loading}
                            >
                                {loading
                                    ? "Saving..."
                                    : isEditing
                                    ? "Save changes"
                                    : "Save application"}
                            </Button>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}