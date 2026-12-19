
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAppContext } from "../context/AppContext";

import ApplicationCard from "../components/ApplicationCard";
import Button from "../components/Button";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";

export default function ApplicationPipeline() {
  const navigate = useNavigate();

  const {
    applications,
    updateApplication,
    deleteApplication,
    loading,
    error,
    fetchApplications,
  } = useAppContext();

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const isLoading = Boolean(loading?.applications);
  const apiError = error?.applications;

  const statuses = [
    "Saved",
    "Applied",
    "Interviewing",
    "Offered",
    "Rejected",
    "Closed",
  ];

  // Update application status
  const handleStatusChange = async (id, newStatus) => {
    try {
      setBusyId(id);
      setActionError("");

      await updateApplication(id, {
        status: newStatus,
      });
    } catch (err) {
      setActionError(
        err.message || "Failed to update application."
      );
    } finally {
      setBusyId(null);
    }
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      setBusyId(id);
      setActionError("");

      await deleteApplication(id);
    } catch (err) {
      setActionError(
        err.message || "Failed to delete application."
      );
    } finally {
      setBusyId(null);
    }
  };

  // Edit application
  const handleEdit = (id) => {
    navigate(`/add-application/${id}`);
  };

  // Search and filter applications
  const filteredApplications = applications.filter(
    (application) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        application.company?.toLowerCase().includes(searchText) ||
        application.jobTitle?.toLowerCase().includes(searchText);

      const matchesStatus =
        filterStatus === "All" ||
        application.status === filterStatus;

      return matchesSearch && matchesStatus;
    }
  );

  // Get applications by status
  const getApplicationsByStatus = (status) => {
    return filteredApplications.filter(
      (application) => application.status === status
    );
  };

  // Summary calculations
  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (application) => application.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (application) => application.status === "Interviewing"
  ).length;

  const offeredCount = applications.filter(
    (application) => application.status === "Offered"
  ).length;

  // Filter options
  const statusOptions = [
    { value: "All", label: "All Statuses" },
    ...statuses.map((status) => ({
      value: status,
      label: status,
    })),
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">

        {/* Page Header */}
        <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Your Applications
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Application Pipeline
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Keep track of your applications and see what stage each
              opportunity is at.
            </p>
          </div>

          <Button onClick={() => navigate("/add-application")}>
            <span aria-hidden="true" className="text-lg">
              +
            </span>
            Add Application
          </Button>
        </section>

        {/* Action Error */}
        {actionError && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {actionError}
          </div>
        )}

        {/* API Error */}
        {apiError && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4"
          >
            <p className="text-sm text-red-700">
              {apiError}
            </p>

            <Button
              size="sm"
              variant="secondary"
              className="mt-3"
              onClick={() => fetchApplications().catch(() => {})}
            >
              Try Again
            </Button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-slate-200 bg-white p-8 text-center"
          >
            <p className="font-medium text-slate-700">
              Loading applications...
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Please wait while we fetch your data.
            </p>
          </div>
        )}

        {/* Summary Cards */}
        <section
          aria-label="Application summary"
          className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-sm text-slate-500">
              Total Applications
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {totalApplications}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-sm text-slate-500">
              Applied
            </p>
            <p className="mt-2 text-2xl font-bold text-blue-700">
              {appliedCount}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-sm text-slate-500">
              Interviews
            </p>
            <p className="mt-2 text-2xl font-bold text-amber-700">
              {interviewCount}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-sm text-slate-500">
              Offers
            </p>
            <p className="mt-2 text-2xl font-bold text-emerald-700">
              {offeredCount}
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            label="Search Applications"
            name="search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by company or job title..."
          />

          <SelectField
            label="Filter by Status"
            name="statusFilter"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            options={statusOptions}
            placeholder="Select status"
          />
        </section>

        {/* Applications Board */}
        {!isLoading && !apiError && (
          <section
            aria-label="Applications grouped by status"
            className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {statuses.map((status) => {
              const statusApplications =
                getApplicationsByStatus(status);

              if (
                filterStatus !== "All" &&
                filterStatus !== status
              ) {
                return null;
              }

              if (
                search &&
                statusApplications.length === 0
              ) {
                return null;
              }

              return (
                <section
                  key={status}
                  aria-label={`${status} applications`}
                  className="rounded-xl border border-slate-200 bg-slate-100/70 p-3 sm:p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2 px-1">
                    <h2 className="font-bold text-slate-800">
                      {status}
                    </h2>

                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
                      {statusApplications.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {statusApplications.map((application) => (
                      <ApplicationCard
                        key={application.id}
                        application={application}
                        onStatusChange={handleStatusChange}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                        isBusy={busyId === application.id}
                      />
                    ))}

                    {statusApplications.length === 0 && (
                      <p className="rounded-lg border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-500">
                        No applications in this stage.
                      </p>
                    )}
                  </div>
                </section>
              );
            })}
          </section>
        )}

        {/* Empty State */}
        {!isLoading &&
          !apiError &&
          filteredApplications.length === 0 && (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <h2 className="text-lg font-semibold text-slate-800">
                {applications.length === 0
                  ? "No Applications Yet"
                  : "No Applications Found"}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {applications.length === 0
                  ? "Start tracking your job applications by adding your first application."
                  : "Try changing your search or filter."}
              </p>

              {applications.length === 0 && (
                <Button
                  className="mt-5"
                  onClick={() => navigate("/add-application")}
                >
                  Add Your First Application
                </Button>
              )}
            </div>
          )}
      </div>
    </main>
  );
}
