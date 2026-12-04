import { createContext, useContext, useEffect, useState } from "react";
import applicationsData from "../data/applications.json";

const AppContext = createContext(null);

// Helper function to safely read data from localStorage
function getStoredData(key, fallback) {
  try {
    const storedData = localStorage.getItem(key);

    return storedData ? JSON.parse(storedData) : fallback;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
}

export function AppProvider({ children }) {
  // User Authentication
  const [user, setUser] = useState(() =>
    getStoredData("careerify_user", null)
  );

  // Applications
  const [applications, setApplications] = useState(() =>
    getStoredData("careerify_applications", applicationsData)
  );

  // Jobs
  const [jobs, setJobs] = useState(() =>
    getStoredData("careerify_jobs", [])
  );

  // Save user whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("careerify_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("careerify_user");
    }
  }, [user]);

  // Save applications whenever they change
  useEffect(() => {
    localStorage.setItem(
      "careerify_applications",
      JSON.stringify(applications)
    );
  }, [applications]);

  // Save jobs whenever they change
  useEffect(() => {
    localStorage.setItem("careerify_jobs", JSON.stringify(jobs));
  }, [jobs]);

  // Login
  function login(userData) {
    setUser(userData);
  }

  // Register
  function register(userData) {
    setUser(userData);
  }

  // Logout
  function logout() {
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

    jobs,
    setJobs,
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