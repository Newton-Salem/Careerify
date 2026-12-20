import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/Button";
import { useAppContext } from "../context/AppContext";
import { apiRequest } from "../services/api";
import { useToast } from "../context/ToastContext";
import Spinner from "../components/Spinner";

export default function JobDetails() {
  const { id } = useParams();
  const { isJobTracked, toggleTrackedJob } = useAppContext();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [retry, setRetry] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    let active = true;
    setJob(null);
    setLoading(true);
    setError("");
    setNotFound(false);

    async function loadJob() {
      try {
        const result = await apiRequest(`/jobs/${encodeURIComponent(id)}`);
        if (active) setJob(result);
      } catch (err) {
        if (!active) return;
        if (err.status === 404) setNotFound(true);
        else setError("Couldn't load this job. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadJob();
    return () => { active = false; };
  }, [id, retry]);

  async function handleToggleTracked() {
    if (saving || !job) return;
    const wasTracked = isJobTracked(job.id);
    setSaving(true);
    try {
      await toggleTrackedJob(job);
      toast.success(wasTracked ? "Removed from tracker" : "Saved to tracker");
    } catch (err) {
      toast.error(err.message || "Couldn't update your tracker.");
    } finally {
      setSaving(false);
    }
  }

    if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <Spinner label="Loading job..." />
      </main>
    );
  }
  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div role="alert" className="mx-auto max-w-3xl rounded-2xl bg-white p-8">
          <p className="text-red-700">{error}</p>
          <Button className="mt-4" onClick={() => setRetry((value) => value + 1)}>
            Try again
          </Button>
        </div>
      </main>
    );
  }

  if (notFound || !job) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Opportunity unavailable
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            We couldn't find that job.
          </h1>
          <p className="mt-3 text-slate-600">
            It may have been removed or the link may be incorrect.
          </p>
          <Link
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
            to="/job-board"
          >
            Back to Job Board
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500"
          aria-label="Breadcrumb"
        >
          <Link className="hover:text-indigo-600" to="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="hover:text-indigo-600" to="/job-board">
            Job Board
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-800" aria-current="page">
            {job.title}
          </span>
        </nav>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-700"
              aria-hidden="true"
            >
              {job.initial}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap gap-2">
                {[job.type, job.workplace, job.experience].map((label) => (
                  <span
                    className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700"
                    key={label}
                  >
                    {label}
                  </span>
                ))}
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                {job.title}
              </h1>
              <p className="mt-1 text-lg text-slate-600">{job.company}</p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                <span>{job.location}</span>
                <span>{job.workplace} work</span>
                <span>{job.type}</span>
              </div>

              <p className="mt-4 font-semibold text-indigo-700">
                {job.salaryLabel}
              </p>
            </div>

            <Link
              className="inline-flex shrink-0 justify-center rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              to="/job-board"
            >
              Back to Job Board
            </Link>
          </div>
        </section>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                The role
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Job Description
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                {job.description}
              </p>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Key Responsibilities
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-6 text-slate-600">
                {(job.responsibilities || []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                What you'll need
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Required Skills
              </h2>
              <p className="mt-3 text-slate-600">
                Skills and qualifications for this role.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {(job.skills || []).map((skill) => (
                  <span
                    className="rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Qualifications
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-6 text-slate-600">
                {(job.qualifications || []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Meet the employer
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                About {job.company}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                {job.companyDescription}
              </p>

              <dl className="mt-6 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-slate-500">Industry</dt>
                  <dd className="mt-1 font-semibold text-slate-800">
                    {job.industry}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Work arrangement</dt>
                  <dd className="mt-1 font-semibold text-slate-800">
                    {job.workplace}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Location</dt>
                  <dd className="mt-1 font-semibold text-slate-800">
                    {job.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Company website</dt>
                  <dd className="mt-1 font-semibold text-slate-800">
                    Not provided
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">
                Job Overview
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                A quick summary of this role
              </p>

              <dl className="mt-5 space-y-4">
                {[
                  ["Employment Type", job.type],
                  ["Experience Level", job.experience],
                  ["Work Location", job.workplace],
                  ["Location", job.location],
                  ["Monthly Salary", job.salaryLabel],
                  ["Company", job.company],
                ].map(([label, value]) => (
                  <div
                    className="flex flex-col gap-1 border-b border-slate-100 pb-3"
                    key={label}
                  >
                    <dt className="text-sm text-slate-500">{label}</dt>
                    <dd className="font-semibold text-slate-800">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="rounded-2xl bg-indigo-600 p-6 text-white shadow-sm">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl"
                aria-hidden="true"
              >
                ✓
              </div>
              <h2 className="mt-4 text-xl font-bold">
                Track this opportunity
              </h2>
              <p className="mt-2 text-sm leading-6 text-indigo-100">
                Keep your job search organized by adding this opportunity to
                your tracker.
              </p>
              <Button
                variant="secondary"
                fullWidth
                className="mt-5 text-indigo-700"
                aria-pressed={isJobTracked(job.id)}
                disabled={saving}
                onClick={handleToggleTracked}
              >
                {saving ? "Updating…" : isJobTracked(job.id) ? "Remove from Tracker" : "Add to Tracker"}
              </Button>

            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}