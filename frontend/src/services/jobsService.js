import { apiRequest } from "./api";

export const getJobs = () => apiRequest("/jobs");

export const getJobById = (id) => apiRequest(`/jobs/${encodeURIComponent(id)}`);