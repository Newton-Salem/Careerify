
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import auth from "../services/auth";
import { getJobs } from "../services/jobsService";

import {
  getApplications,
  createApplication,
  updateApplication as patchApplication,
  deleteApplication as removeApplication,
} from "../services/applicationsService";

const AppContext = createContext(null);

const messageOf = (err) => err?.message || "Something went wrong";

export function AppProvider({ children }) {
  // ---- User -------------------------------------------------------------
  const [user, setUser] = useState(() => auth.getCurrentUser());

  // ---- Server data ------------------------------------------------------
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState({
    jobs: false,
    applications: false,
    profile: false,
  });

  const [error, setError] = useState({
    jobs: "",
    applications: "",
    profile: "",
  });

  const setLoadingFor = (key, value) =>
    setLoading((prev) => ({ ...prev, [key]: value }));

  const setErrorFor = (key, value) =>
    setError((prev) => ({ ...prev, [key]: value }));

  // Keep the saved user updated
  useEffect(() => {
    if (user) auth.updateCurrentUser(user);
  }, [user]);

  // ---- Jobs -------------------------------------------------------------
  const fetchJobs = useCallback(async () => {
    try {
      setLoadingFor("jobs", true);
      setErrorFor("jobs", "");

      setJobs(await getJobs());
    } catch (err) {
      setErrorFor("jobs", messageOf(err));
    } finally {
      setLoadingFor("jobs", false);
    }
  }, []);

  // ---- Applications -----------------------------------------------------
  const fetchApplications = useCallback(
    async (userId) => {
      const id = userId || user?.id;

      if (!id) return;

      try {
        setLoadingFor("applications", true);
        setErrorFor("applications", "");

        setApplications(await getApplications(id));
      } catch (err) {
        setErrorFor("applications", messageOf(err));
        throw err;
      } finally {
        setLoadingFor("applications", false);
      }
    },
    [user?.id]
  );

  // ---- Add Application --------------------------------------------------
  const addApplication = useCallback(
    async (data) => {
      const payload = {
        ...data,
        id: String(data.id ?? `app-${Date.now()}`),
        userId: data.userId ?? user?.id,
        jobId: data.jobId ?? null,
      };

      const created = await createApplication(payload);

      setApplications((prev) => [...prev, created]);

      return created;
    },
    [user?.id]
  );

  // ---- Update Application ----------------------------------------------
  const updateApplication = useCallback(async (id, data) => {
    const updated = await patchApplication(id, data);

    setApplications((prev) =>
      prev.map((app) => (app.id === id ? updated : app))
    );

    return updated;
  }, []);

  // ---- Delete Application ----------------------------------------------
  const deleteApplication = useCallback(async (id) => {
    await removeApplication(id);

    setApplications((prev) =>
      prev.filter((app) => app.id !== id)
    );
  }, []);

  // ---- Profile ----------------------------------------------------------
  const updateProfile = useCallback(async (data) => {
    setUser((prev) => ({ ...prev, ...data }));
  }, []);

  // ---- Auth -------------------------------------------------------------
  async function login(data) {
    const loggedInUser = await auth.login(data);
    setUser(loggedInUser);
  }

  async function register(data) {
    const newUser = await auth.register(data);
    setUser(newUser);
  }

  function logout() {
    auth.logout();
    setUser(null);
    setApplications([]);
  }

  // ---- Tracker helpers --------------------------------------------------
  const isJobTracked = useCallback(
    (jobId) => applications.some((app) => app.jobId === jobId),
    [applications]
  );

  const toggleTrackedJob = useCallback(
    async (job) => {
      const existing = applications.find(
        (app) => app.jobId === job.id
      );

      if (existing) {
        await deleteApplication(existing.id);
        return;
      }

      const type = job.employmentType ?? job.type ?? "";
      const salary = job.salary ?? (job.salaryMin ? job.salaryLabel : "");

      await addApplication({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        location: job.location,
        employmentType: String(type).toLowerCase(),
        salary: salary || "",
        jobUrl: job.jobUrl || "",
        status: "Saved",
        appliedDate: "",
        contactEmail: "",
        followUpDate: "",
        notes: "",
      });
    },
    [applications, addApplication, deleteApplication]
  );

  // ---- Initial loads ----------------------------------------------------
  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  useEffect(() => {
    if (user?.id) {
      fetchApplications(user.id).catch(() => {});
    }
  }, [user?.id, fetchApplications]);

  // ---- Context value ----------------------------------------------------
  const value = useMemo(
    () => ({
      user,
      setUser,
      login,
      register,
      logout,

      jobs,
      applications,
      loading,
      error,

      fetchJobs,
      fetchApplications,
      addApplication,
      updateApplication,
      deleteApplication,
      updateProfile,

      isJobTracked,
      toggleTrackedJob,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      user,
      jobs,
      applications,
      loading,
      error,
      fetchJobs,
      fetchApplications,
      addApplication,
      updateApplication,
      deleteApplication,
      updateProfile,
      isJobTracked,
      toggleTrackedJob,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// ---- Custom Hook --------------------------------------------------------
export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside an AppProvider");
  }

  return context;
}
