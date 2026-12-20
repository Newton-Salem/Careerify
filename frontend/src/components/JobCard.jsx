import { memo } from "react";
import { Link } from "react-router-dom";

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function JobCard({ job, isSaved, isSaving = false, onToggleSave }) {
  const postedDate = new Date(job.postedAt);
  const dateLabel = Number.isNaN(postedDate.getTime())
    ? "Date unavailable"
    : `Posted ${dateFormatter.format(postedDate)}`;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-bold ${job.colorClass || "bg-indigo-100 text-indigo-700"}`}
          aria-hidden="true"
        >
          {job.initial || job.company?.charAt(0) || "?"}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{job.company}</p>
            </div>
            <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${job.badgeClass || "bg-indigo-50 text-indigo-700"}`}>
              {job.type}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            <span><span aria-hidden="true">⌖ </span>{job.location}</span>
            <span><span aria-hidden="true">◉ </span>{job.workplace}</span>
            <span><span aria-hidden="true">◷ </span>{job.salaryLabel || "Salary not specified"}</span>
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-600">
            {job.summary || job.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2" aria-label="Skills">
            {(job.skills || []).slice(0, 4).map((skill) => (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700" key={skill}>
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-slate-500">
              {[job.experience, dateLabel].filter(Boolean).join(" · ")}
            </span>
            <div className="flex gap-3">
              <button
                type="button"
                aria-disabled={isSaving}
                className={`h-9 w-28 rounded-lg border text-sm font-semibold transition transition ${isSaving ? "opacity-60 cursor-wait" : ""} ${isSaved
                  ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}
                aria-pressed={isSaved}
                onClick={() => {
                  if (!isSaving) onToggleSave(job);
                }}
              >
                {isSaving ? "Updating…" : isSaved ? "♥ Saved" : "♡ Save"}
              </button>
              <Link
                className="flex h-9 w-28 items-center justify-center rounded-lg bg-indigo-600 text-sm font-semibold text-white transition hover:bg-indigo-700"
                to={`/job-details/${encodeURIComponent(job.id)}`}
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
export default memo(JobCard);