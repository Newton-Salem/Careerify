import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { useAppContext } from "../context/AppContext";

function Home() {
  const navigate = useNavigate();
  const { applications } = useAppContext();

  const features = [
    {
      icon: "📊",
      title: "Track Your Progress",
      description:
        "Monitor all your job applications and see your career progress in one dashboard.",
    },
    {
      icon: "💼",
      title: "Discover Opportunities",
      description:
        "Explore job opportunities and find positions that match your skills and interests.",
    },
    {
      icon: "📋",
      title: "Organize Applications",
      description:
        "Manage your applications and organize them by recruitment stages.",
    },
  ];

  const totalApplications = applications.length;

  const interviewCount = applications.filter(
    (application) => application.status === "Interviewing"
  ).length;

  const progress = totalApplications
    ? Math.round(
        (applications.filter((a) => a.status !== "Saved").length /
          totalApplications) *
          100
      )
    : 0;

  const recentApplications = [...applications].reverse().slice(0, 3);

  return (
    <main id="main-content" className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">

          <div>
            <p className="inline-flex rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
              Your Career Journey Starts Here
            </p>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Manage Your Job Search.
              <span className="block text-indigo-600">
                Build Your Future.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Careerify helps developers and job seekers organize their
              job applications, discover opportunities, and track their
              progress throughout the recruitment process.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="primary"
                onClick={() => navigate("/register")}
              >
                Get Started
              </Button>

              <Button
                variant="secondary"
                onClick={() => navigate("/job-board")}
              >
                Explore Jobs
              </Button>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Your Applications
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Career Overview
                  </h2>
                </div>

                <span className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-600">
                  2026
                </span>
              </div>

              {/* Statistics */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-indigo-50 p-4">
                  <p className="text-sm text-slate-600">
                    Applications
                  </p>

                  <p className="mt-2 text-3xl font-bold text-indigo-700">
                    {totalApplications}
                  </p>
                </div>

                <div className="rounded-lg bg-emerald-50 p-4">
                  <p className="text-sm text-slate-600">
                    Interviews
                  </p>

                  <p className="mt-2 text-3xl font-bold text-emerald-700">
                    {interviewCount}
                  </p>
                </div>
              </div>

              {/* Application Progress */}
              <div className="mt-6">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    Application Progress
                  </span>

                  <span className="text-slate-600">
                    {progress}%
                  </span>
                </div>

                <div
                  className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-label="Application progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="mt-6">
                <h3 className="font-semibold text-slate-800">
                  Recent Activity
                </h3>

                <div className="mt-4 space-y-4">
                  {recentApplications.map((app) => (
                    <div key={app.id} className="flex items-center gap-3">
                      <span
                        className="h-3 w-3 rounded-full bg-indigo-500"
                        aria-hidden="true"
                      ></span>

                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {app.status}
                        </p>

                        <p className="text-xs text-slate-600">
                          {app.jobTitle}
                        </p>
                      </div>
                    </div>
                  ))}

                  {applications.length === 0 && (
                    <p className="text-sm text-slate-600">
                      No activity yet. Save a job to get started.
                    </p>
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Why Careerify?
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            Everything You Need to Manage Your Career
          </h2>

          <p className="mt-4 text-slate-600">
            Stay organized, save time, and keep track of every opportunity.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl"
                aria-hidden="true"
              >
                {feature.icon}
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

      </section>

      {/* CTA Section */}
      <section className="bg-indigo-600">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">

          <h2 className="text-3xl font-bold text-white">
            Ready to Organize Your Job Search?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-indigo-100">
            Start tracking your applications and take control of your
            career journey with Careerify.
          </p>

          <div className="mt-8 flex justify-center">
            <Button
              variant="secondary"
              onClick={() => navigate("/register")}
              className="border-white bg-white text-indigo-700 hover:bg-indigo-50"
            >
              Create Your Account
            </Button>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;