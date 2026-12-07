import {
    STORAGE_KEYS,
    getItem,
    setItem,
    removeItem,
    getSessionItem,
    setSessionItem,
    removeSessionItem
} from "./storage";

async function hashPassword(password, salt) {
    const encoder = new TextEncoder();

    const key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    const hash = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: encoder.encode(salt),
            iterations: 600000,
            hash: "SHA-256"
        },
        key,
        256
    );

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

function publicUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
    };
}

function saveCurrentUser(user, remember = false) {
    removeItem(STORAGE_KEYS.USER);
    removeSessionItem(STORAGE_KEYS.USER);

    if (remember) {
        setItem(STORAGE_KEYS.USER, user);
    } else {
        setSessionItem(STORAGE_KEYS.USER, user);
    }
}

export async function register({ name, email, password }) {
    const users = getItem(STORAGE_KEYS.USERS, []);

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
        user => user.email === normalizedEmail
    );

    if (existingUser) {
        throw new Error("This email is already registered.");
    }

    if (!name.trim() || !normalizedEmail || !password) {
        throw new Error("Please complete all required fields.");
    }

    if (password.length < 8 || !/\d/.test(password)) {
        throw new Error(
            "Password must contain at least 8 characters and a number."
        );
    }

    const salt = crypto.randomUUID();

    const newUser = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: normalizedEmail,
        salt,
        passwordHash: await hashPassword(password, salt),
        createdAt: new Date().toISOString()
    };

    setItem(STORAGE_KEYS.USERS, [...users, newUser]);

    const user = publicUser(newUser);

    saveCurrentUser(user);

    return user;
}

export async function login({
    email,
    password,
    remember = false
}) {
    const users = getItem(STORAGE_KEYS.USERS, []);

    const normalizedEmail = email.trim().toLowerCase();

    const user = users.find(
        item => item.email === normalizedEmail
    );

    if (!user) {
        throw new Error("Invalid email or password.");
    }

    const passwordHash = await hashPassword(
        password,
        user.salt
    );

    if (user.passwordHash !== passwordHash) {
        throw new Error("Invalid email or password.");
    }

    const currentUser = publicUser(user);

    saveCurrentUser(currentUser, remember);

    return currentUser;
}

export function logout() {
    removeItem(STORAGE_KEYS.USER);
    removeSessionItem(STORAGE_KEYS.USER);
}

export function getCurrentUser() {
    return (
        getSessionItem(STORAGE_KEYS.USER) ||
        getItem(STORAGE_KEYS.USER)
    );
}

export function isAuthenticated() {
    return Boolean(getCurrentUser());
}
export function updateCurrentUser(user) {
    if (getSessionItem(STORAGE_KEYS.USER)) {
        setSessionItem(STORAGE_KEYS.USER, user);
    } else {
        setItem(STORAGE_KEYS.USER, user);
    }
}

const auth = {
    register,
    login,
    logout,
    getCurrentUser,
    isAuthenticated,
    updateCurrentUser
};

export default auth;