
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Sidebar from "../components/Sidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

function Dashboard() {

  // Phase 4: Get API loading, error and fetch function
  const {
    user,
    applications: rawApplications,
    loading,
    error,
    fetchApplications
  } = useAppContext();

  // Phase 4: Retry loading applications
  async function handleRetry() {
    try {
      await fetchApplications(user?.id);
    } catch (err) {
      console.error(err);
    }
  }

  const applications = rawApplications.map((app) => {
    const status = (app.status || "").trim().toLowerCase();

    return {
      ...app,
      status: status.charAt(0).toUpperCase() + status.slice(1),
      date: app.appliedDate || app.date || ""
    };
  });

  const totalApplications = applications.length;

  const interviews = applications.filter(
    (app) => app.status === "Interviewing"
  ).length;

  const offers = applications.filter(
    (app) => app.status === "Offered"
  ).length;

  const submittedApplications = applications.filter(
    (app) => app.status !== "Saved"
  ).length;

  const offerRate = submittedApplications > 0
    ? ((offers / submittedApplications) * 100).toFixed(1)
    : "0.0";

  const stages = [
    "Saved",
    "Applied",
    "Interviewing",
    "Offered",
    "Closed"
  ];

  const stageColors = {
    Saved: "#94a3b8",
    Applied: "#4f46e5",
    Interviewing: "#fb923c",
    Offered: "#10b981",
    Closed: "#fb7185",
    Screening: "#818cf8",
    Rejected: "#f43f5e"
  };

  const allStages = [
    ...new Set([
      ...stages,
      ...applications.map((app) => app.status)
    ])
  ];

  const stageData = allStages.map((stage) => ({
    name: stage,
    count: applications.filter(
      (app) => app.status === stage
    ).length
  }));

  const employmentLabels = {
    "full-time": "Full-time",
    "remote": "Remote",
    "internship": "Internship",
    "contract": "Contract"
  };

  function getEmploymentType(app) {
    const type = (app.employmentType || "").trim().toLowerCase();

    return employmentLabels[type] || "Not specified";
  }

  const workTypes = [
    ...new Set(applications.map(getEmploymentType))
  ];

  const workTypeData = workTypes.map((type) => ({
    name: type,
    value: applications.filter(
      (app) => getEmploymentType(app) === type
    ).length
  }));

  const colors = [
    "#4f46e5",
    "#38bdf8",
    "#f59e0b",
    "#94a3b8"
  ];

  const recentApplications = [...applications]
    .sort(
      (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
    )
    .slice(0, 5);

  const statusClasses = {
    Saved: "bg-slate-100 text-slate-700",
    Applied: "bg-indigo-50 text-indigo-700",
    Screening: "bg-violet-50 text-violet-700",
    Interviewing: "bg-orange-50 text-orange-700",
    Offered: "bg-emerald-50 text-emerald-700",
    Closed: "bg-rose-50 text-rose-700",
    Rejected: "bg-red-50 text-red-700"
  };

  const stats = [
    {
      id: 1,
      title: "Tracked Applications",
      value: totalApplications,
      description: "All tracked applications",
      color: "bg-indigo-400"
    },
    {
      id: 2,
      title: "Interviewing",
      value: interviews,
      description: "Applications at interview stage",
      color: "bg-orange-300"
    },
    {
      id: 3,
      title: "Offer Rate",
      value: `${offerRate}%`,
      description: "Offers from submitted applications",
      color: "bg-emerald-400"
    }
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#f6f7fc] text-slate-800">

      <Sidebar />

      <main className="flex-1 min-w-0 p-5 lg:p-8">

        <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-7">

          <div>

            <p className="text-xs tracking-wider font-bold text-indigo-600 uppercase mb-2">
              Your Career Dashboard
            </p>

            <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">
              Welcome back, {user?.name || user?.fullName || "Job Seeker"} 👋
            </h1>

            <p className="text-sm md:text-base text-slate-500 mt-2">
              Here's what's happening with your job search.
            </p>

          </div>

          <Link
            to="/add-application"
            className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition text-center"
          >
            + Add Application
          </Link>

        </section>

        {/* Phase 4: Loading State */}

        {loading.applications ? (

          <div
            role="status"
            className="bg-white rounded-xl border border-slate-200 p-10 text-center"
          >

            <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-100 border-t-indigo-600 mx-auto mb-4" />

            <p className="text-slate-600">
              Loading applications...
            </p>

          </div>

        ) : error.applications ? (

          /* Phase 4: Error State and Retry Button */

          <div
            role="alert"
            className="bg-white rounded-xl border border-slate-200 p-10 text-center"
          >

            <p className="font-semibold text-red-600">
              Unable to load applications.
            </p>

            <p className="text-sm text-slate-500 mt-2">
              {error.applications}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
            >
              Try Again
            </button>

          </div>

        ) : (

          <>
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">

              {stats.map((stat) => (

                <article
                  key={stat.id}
                  className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                >

                  <div className={`h-1 ${stat.color}`} />

                  <div className="p-6">

                    <p className="text-sm text-slate-500">
                      {stat.title}
                    </p>

                    <p className="text-3xl font-bold mt-2 text-slate-900">
                      {stat.value}
                    </p>

                    <p className="text-xs text-slate-500 mt-2">
                      {stat.description}
                    </p>

                  </div>

                </article>

              ))}

            </section>

            <section className="grid grid-cols-1 xl:grid-cols-5 gap-5 mb-6">

              <article className="xl:col-span-3 min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm">

                <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between">

                  <div>

                    <h2 className="font-semibold text-lg">
                      Applications by Stage
                    </h2>

                    <p className="text-xs text-slate-500 mt-1">
                      Current application pipeline
                    </p>

                  </div>

                  <span className="border border-slate-200 px-3 py-1 rounded-lg text-xs text-slate-500">
                    All time
                  </span>

                </div>

                <div className="p-4 overflow-x-auto">

                  <div className="h-64 min-w-[320px]">

                    <ResponsiveContainer width="100%" height="100%">

                      <BarChart data={stageData}>

                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 11 }}
                        />

                        <YAxis
                          allowDecimals={false}
                          tick={{ fontSize: 12 }}
                        />

                        <Tooltip />

                        <Bar
                          dataKey="count"
                          name="Applications"
                          radius={[6, 6, 0, 0]}
                          maxBarSize={45}
                        >

                          {stageData.map((entry) => (

                            <Cell
                              key={entry.name}
                              fill={
                                stageColors[entry.name] || "#6366f1"
                              }
                            />

                          ))}

                        </Bar>

                      </BarChart>

                    </ResponsiveContainer>

                  </div>

                  <p className="sr-only">
                    {stageData.map(
                      (stage) => `${stage.name}: ${stage.count}`
                    ).join(", ")}
                  </p>

                </div>

              </article>

              <article className="xl:col-span-2 min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm">

                <div className="px-6 py-5 border-b border-slate-100">

                  <h2 className="font-semibold text-lg">
                    Employment Type Distribution
                  </h2>

                  <p className="text-xs text-slate-500 mt-1">
                    Applications by employment type
                  </p>

                </div>

                <div className="p-6">

                  {totalApplications > 0 ? (

                    <>

                      <div className="relative h-52">

                        <ResponsiveContainer width="100%" height="100%">

                          <PieChart>

                            <Pie
                              data={workTypeData}
                              dataKey="value"
                              nameKey="name"
                              cx="50%"
                              cy="50%"
                              innerRadius={55}
                              outerRadius={85}
                              paddingAngle={3}
                            >

                              {workTypeData.map((entry, index) => (

                                <Cell
                                  key={entry.name}
                                  fill={colors[index % colors.length]}
                                />

                              ))}

                            </Pie>

                            <Tooltip />

                          </PieChart>

                        </ResponsiveContainer>

                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">

                          <span className="text-2xl font-bold">
                            {totalApplications}
                          </span>

                          <span className="text-xs text-slate-500">
                            Total
                          </span>

                        </div>

                      </div>

                      <div className="space-y-3 mt-4">

                        {workTypeData.map((type, index) => (

                          <div
                            key={type.name}
                            className="flex items-center justify-between text-sm"
                          >

                            <span className="flex items-center gap-2">

                              <span
                                className="w-3 h-3 rounded-full"
                                style={{
                                  backgroundColor:
                                    colors[index % colors.length]
                                }}
                              />

                              {type.name}

                            </span>

                            <strong>
                              {(
                                (type.value / totalApplications) * 100
                              ).toFixed(0)}%
                            </strong>

                          </div>

                        ))}

                      </div>

                    </>

                  ) : (

                    <p className="text-center text-sm text-slate-500 py-16">
                      No application data available.
                    </p>

                  )}

                </div>

              </article>

            </section>

            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

              <div className="px-6 py-5 flex flex-wrap gap-3 justify-between items-center border-b border-slate-100">

                <div>

                  <h2 className="text-lg font-semibold">
                    Recent Applications
                  </h2>

                  <p className="text-xs text-slate-500 mt-1">
                    Your latest job application activity
                  </p>

                </div>

                <Link
                  to="/application-pipeline"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  View all applications
                </Link>

              </div>

              {recentApplications.length > 0 ? (

                <div className="overflow-x-auto">

                  <table className="w-full text-left min-w-[650px]">

                    <thead className="text-xs text-slate-500">

                      <tr>

                        <th scope="col" className="px-6 py-4 font-medium">
                          POSITION
                        </th>

                        <th scope="col" className="px-6 py-4 font-medium">
                          COMPANY
                        </th>

                        <th scope="col" className="px-6 py-4 font-medium">
                          STATUS
                        </th>

                        <th scope="col" className="px-6 py-4 font-medium">
                          DATE
                        </th>

                      </tr>

                    </thead>

                    <tbody className="text-sm">

                      {recentApplications.map((app) => (

                        <tr
                          key={app.id}
                          className="border-t border-slate-100 hover:bg-slate-50 transition"
                        >

                          <td className="px-6 py-4 font-medium">
                            {app.jobTitle}
                          </td>

                          <td className="px-6 py-4">
                            {app.company}
                          </td>

                          <td className="px-6 py-4">

                            <span
                              className={`px-3 py-1 rounded-full text-xs ${
                                statusClasses[app.status] ||
                                "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {app.status}
                            </span>

                          </td>

                          <td className="px-6 py-4 text-slate-500">
                            {app.date}
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              ) : (

                <div className="p-10 text-center">

                  <p className="text-slate-500">
                    No applications yet.
                  </p>

                  <Link
                    to="/add-application"
                    className="inline-block mt-4 text-indigo-600 font-semibold"
                  >
                    Add your first application
                  </Link>

                </div>

              )}

            </section>

          </>

        )}

      </main>

    </div>
  );
}

export default Dashboard;
