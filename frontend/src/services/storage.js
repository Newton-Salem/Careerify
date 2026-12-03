export const STORAGE_KEYS = {
    USERS: "careerify_users",
    USER: "careerify_current_user",
    APPLICATIONS: "careerify_applications"
};

export function getItem(key, defaultValue = null) {
    try {
        const value = localStorage.getItem(key);

        return value === null
            ? defaultValue
            : JSON.parse(value);
    } catch {
        return defaultValue;
    }
}

export function setItem(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function removeItem(key) {
    localStorage.removeItem(key);
}

export function getSessionItem(key, defaultValue = null) {
    try {
        const value = sessionStorage.getItem(key);

        return value === null
            ? defaultValue
            : JSON.parse(value);
    } catch {
        return defaultValue;
    }
}

export function setSessionItem(key, value) {
    sessionStorage.setItem(key, JSON.stringify(value));
}

export function removeSessionItem(key) {
    sessionStorage.removeItem(key);
}

const storage = {
    getItem,
    setItem,
    removeItem,
    getSessionItem,
    setSessionItem,
    removeSessionItem
};

export default storage;