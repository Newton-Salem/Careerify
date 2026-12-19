import { apiRequest } from "./api";

// Phase 4: Fetch user profile
export function getUser(id) {
  return apiRequest(`/users/${encodeURIComponent(id)}`);
}

// Phase 4: Create profile for an existing local account
export function createUserProfile(user) {
  return apiRequest("/users", {
    method: "POST",
    body: JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      location: user.location || "",
      phone: user.phone || "",
      desiredRole: user.desiredRole || "",
      experienceLevel: user.experienceLevel || "",
      preferredWorkType: user.preferredWorkType || "",
      preferredLocation: user.preferredLocation || "",
      expectedSalary: user.expectedSalary || "",
      linkedin: user.linkedin || "",
      skills: user.skills || [],
      notifications: user.notifications || {
        jobRecommendations: true,
        interviewReminders: true,
        applicationUpdates: true,
        weeklySummary: false
      }
    })
  });
}

// Phase 4: Load or initialize profile
export async function ensureUserProfile(user) {
  try {
    return await getUser(user.id);
  } catch (error) {
    if (error.status !== 404) throw error;

    return createUserProfile(user);
  }
}

// Phase 4: Save profile changes
export function updateUser(id, data) {
  return apiRequest(`/users/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(data)
  });
}