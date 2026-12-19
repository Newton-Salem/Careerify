export function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email.trim()
    );
}

export function isValidPassword(password) {
    return password.length >= 8 && /\d/.test(password);
}

export function isValidUrl(value) {
    try {
        const url = new URL(value);

        return (
            url.protocol === "http:" ||
            url.protocol === "https:"
        );
    } catch {
        return false;
    }
}

export function validateLogin(values) {
    const errors = {};

    if (!values.email.trim()) {
        errors.email = "Email address is required.";
    } else if (!isValidEmail(values.email)) {
        errors.email = "Enter a valid email address.";
    }

    if (!values.password) {
        errors.password = "Password is required.";
    }

    return errors;
}

export function validateRegister(values) {
    const errors = {};

    if (!values.name.trim()) {
        errors.name = "Full name is required.";
    } else if (values.name.trim().length < 2) {
        errors.name = "Enter at least 2 characters.";
    }

    if (!values.email.trim()) {
        errors.email = "Email address is required.";
    } else if (!isValidEmail(values.email)) {
        errors.email = "Enter a valid email address.";
    }

    if (!values.password) {
        errors.password = "Password is required.";
    } else if (!isValidPassword(values.password)) {
        errors.password =
            "Use at least 8 characters, including a number.";
    }

    if (!values.confirmPassword) {
        errors.confirmPassword = "Confirm your password.";
    } else if (
        values.password !== values.confirmPassword
    ) {
        errors.confirmPassword = "Passwords do not match.";
    }

    if (!values.terms) {
        errors.terms =
            "You must accept the terms and privacy policy.";
    }

    return errors;
}

export function validateApplication(values) {
    const errors = {};

    const employmentTypes = [
        "full-time",
        "remote",
        "internship",
        "contract"
    ];

    const statuses = [
        "Saved",
        "Applied",
        "Interviewing",
        "Offered",
        "Rejected",
        "Closed"
    ];

    if (!values.jobTitle.trim()) {
        errors.jobTitle = "Job title is required.";
    }

    if (!values.company.trim()) {
        errors.company = "Company name is required.";
    }

    if (!employmentTypes.includes(values.employmentType)) {
        errors.employmentType =
            "Select an employment type.";
    }

    if (!statuses.includes(values.status)) {
        errors.status = "Select an application status.";
    }

    if (
        values.jobUrl.trim() &&
        !isValidUrl(values.jobUrl.trim())
    ) {
        errors.jobUrl = "Enter a valid job posting link.";
    }

    if (
        values.contactEmail.trim() &&
        !isValidEmail(values.contactEmail)
    ) {
        errors.contactEmail =
            "Enter a valid contact email.";
    }

    if (
        values.appliedDate &&
        values.followUpDate &&
        values.followUpDate < values.appliedDate
    ) {
        errors.followUpDate =
            "Follow-up date cannot be before the applied date.";
    }

    if (values.notes.length > 500) {
        errors.notes =
            "Notes cannot exceed 500 characters.";
    }

    return errors;
}

export function hasErrors(errors) {
    return Object.keys(errors).length > 0;
}