import { apiRequest } from "./api";

export const getApplications = (userId) =>
  apiRequest(`/applications?userId=${encodeURIComponent(userId)}`);

export const getApplicationById = (id) =>
  apiRequest(`/applications/${encodeURIComponent(id)}`);

export const createApplication = (data) =>
  apiRequest("/applications", { method: "POST", body: JSON.stringify(data) });

export const updateApplication = (id, data) =>
  apiRequest(`/applications/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

export const deleteApplication = (id) =>
  apiRequest(`/applications/${encodeURIComponent(id)}`, { method: "DELETE" });