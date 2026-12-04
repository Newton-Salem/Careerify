import { Link } from "react-router-dom";

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export default function JobCard({ job, isSaved, onToggleSave }) {
  return (
    <article className="job-card">
      <div className="job-card-main">
        <div className={"company-mark " + job.colorClass} aria-hidden="true">
          {job.initial}
        </div>

        <div className="job-card-content">
          <div className="job-card-heading">
            <div>
              <h3 className="job-title">{job.title}</h3>
              <p className="company-name">{job.company}</p>
            </div>
            <span className={"type-badge " + job.badgeClass}>{job.type}</span>
          </div>

          <div className="job-meta">
            <span><span aria-hidden="true">⌖</span>{job.location}</span>
            <span><span aria-hidden="true">◉</span>{job.workplace}</span>
            <span><span aria-hidden="true">◷</span>{job.salaryLabel}</span>
          </div>

          <p className="job-summary">{job.summary}</p>

          <div className="skill-list" aria-label="Skills">
            {job.skills.slice(0, 4).map((skill) => (
              <span className="skill-chip" key={skill}>{skill}</span>
            ))}
          </div>

          <div className="job-card-footer">
            <span className="posted-date">
              {job.experience} · Posted {dateFormatter.format(new Date(job.postedAt))}
            </span>

            <div className="job-actions">
              <button
                type="button"
                className={"button button-save" + (isSaved ? " button-saved" : "")}
                aria-pressed={isSaved}
                onClick={() => onToggleSave(job.id)}
              >
                {isSaved ? "♥ Saved" : "♡ Save"}
              </button>
              <Link className="button button-primary" to={"/jobs/" + job.id}>
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
