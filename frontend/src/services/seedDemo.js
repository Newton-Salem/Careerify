import auth from "./auth";
import { getItem, STORAGE_KEYS } from "./storage";

export const DEMO_USER = {
  name: "Demo User",
  email: "demo@careerify.com",
  password: "Demo1234",
};

/** Creates a demo account on first run so reviewers can log in immediately. */
export async function seedDemoUser() {
  const users = getItem(STORAGE_KEYS.USERS, []);
  if (users.some((u) => u.email === DEMO_USER.email)) return;

  try {
    await auth.register(DEMO_USER);
    auth.logout();
  } catch {
    /* ignore */
  }
}