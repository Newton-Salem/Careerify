// The ONLY place that knows the API base URL and how HTTP errors are handled.
export const API_BASE_URL = "http://localhost:3000";

const STATUS_MESSAGES = {
  400: "The request was invalid. Please check your input.",
  404: "The requested item was not found.",
  500: "The server had a problem. Please try again.",
};

export async function apiRequest(endpoint, options = {}) {
  const { headers, ...rest } = options;
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...rest,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
    });
  } catch {
    // Network failure / server offline
    throw new Error(
      "Cannot reach the server. Make sure the API is running (npm run api) and try again."
    );
  }

  if (!response.ok) {
    const error = new Error(
      STATUS_MESSAGES[response.status] || `Request failed (error ${response.status}).`
    );
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) return null;
  return response.json();
}