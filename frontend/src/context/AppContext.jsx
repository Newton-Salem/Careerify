import { createContext, useContext, useEffect, useState } from "react";
import applicationsData from "../data/applications.json";
import auth from "../services/auth";
import { STORAGE_KEYS, getItem, setItem } from "../services/storage";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // User (read from auth service)
  const [user, setUser] = useState(() => auth.getCurrentUser());

  // Applications
  const [applications, setApplications] = useState(() =>
    getItem(STORAGE_KEYS.APPLICATIONS, applicationsData)
  );

  // Keep the saved user updated (needed when profile is edited)
  useEffect(() => {
    if (user) {
      auth.updateCurrentUser(user);
    }
  }, [user]);

  // Save applications whenever they change
  useEffect(() => {
    setItem(STORAGE_KEYS.APPLICATIONS, applications);
  }, [applications]);

  // Login (auth.login checks email and password)
  async function login(data) {
    const loggedInUser = await auth.login(data);
    setUser(loggedInUser);
  }

  // Register
  async function register(data) {
    const newUser = await auth.register(data);
    setUser(newUser);
  }

  // Logout
  function logout() {
    auth.logout();
    setUser(null);
  }

  // Add Application
  function addApplication(newApplication) {
    setApplications((prevApplications) => [
      ...prevApplications,
      {
        ...newApplication,
        id: newApplication.id ?? Date.now(),
      },
    ]);
  }

  // Update Application
  function updateApplication(id, updatedData) {
    setApplications((prevApplications) =>
      prevApplications.map((application) =>
        application.id === id
          ? { ...application, ...updatedData }
          : application
      )
    );
  }

  // Delete Application
  function deleteApplication(id) {
    setApplications((prevApplications) =>
      prevApplications.filter((application) => application.id !== id)
    );
  }

  // Is this job already added to the tracker?
  function isJobTracked(jobId) {
    return applications.some(
      (application) => application.jobId === jobId
    );
  }

  // Add a job to the tracker as "Saved", or remove it if it is already there
  function toggleTrackedJob(job) {
    const existing = applications.find(
      (application) => application.jobId === job.id
    );

    if (existing) {
      deleteApplication(existing.id);
      return;
    }

    addApplication({
      jobId: job.id,
      company: job.company,
      jobTitle: job.title,
      location: job.location,
      employmentType: job.type.toLowerCase(),
      salary: job.salaryMin ? job.salaryLabel : "",
      status: "Saved",
    });
  }

  const value = {
    user,
    setUser,
    login,
    register,
    logout,

    applications,
    setApplications,
    addApplication,
    updateApplication,
    deleteApplication,
    isJobTracked,
    toggleTrackedJob,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// Custom Hook
export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useAppContext must be used inside an AppProvider"
    );
  }

  return context;
}