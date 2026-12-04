import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import jobsData from "../data/jobs.json";

export default function JobDetails() {
  const { jobId } = useParams();
  const job = jobsData.find((item) => item.id === jobId);
  const [isTracked, setIsTracked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("careerify-tracked-jobs") || "[]").includes(jobId);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      const tracked = JSON.parse(localStorage.getItem("careerify-tracked-jobs") || "[]");
      setIsTracked(tracked.includes(jobId));
    } catch {
      setIsTracked(false);
    }
  }, [jobId]);

  function toggleTracked() {
    let tracked = [];
    try {
      tracked = JSON.parse(localStorage.getItem("careerify-tracked-jobs") || "[]");
    } catch {
      tracked = [];
    }
    const next = tracked.includes(jobId)
      ? tracked.filter((id) => id !== jobId)
      : [...tracked, jobId];
    localStorage.setItem("careerify-tracked-jobs", JSON.stringify(next));
    setIsTracked(next.includes(jobId));
  }

  if (!job) {
    return (
      <div className="page-width details-page">
        <div className="not-found-card">
          <p className="eyebrow">Opportunity unavailable</p>
          <h1>We couldn't find that job.</h1>
          <p className="muted-copy">It may have been removed or the link may be incorrect.</p>
          <Link className="button button-primary" to="/">Back to Job Board</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-width details-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/">Job Board</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{job.title}</span>
      </nav>

      <section className="detail-summary-card">
        <div className="summary-accent" />
        <div className="detail-summary-content">
          <div className="detail-company-mark" aria-hidden="true">{job.initial}</div>

          <div className="detail-heading">
            <div className="badge-row">
              <span className="detail-badge">{job.type}</span>
              <span className="detail-badge badge-green">{job.workplace}</span>
              <span className="detail-badge badge-neutral">{job.experience}</span>
            </div>
            <h1>{job.title}</h1>
            <p className="detail-company">{job.company}</p>
            <div className="detail-meta">
              <span>{job.location}</span>
              <span>{job.workplace} work</span>
              <span>{job.type}</span>
            </div>
            <p className="detail-salary">{job.salaryLabel}</p>
          </div>

          <Link className="button button-primary detail-apply" to="/">
            Back to Job Board
          </Link>
        </div>
      </section>

      <div className="details-layout">
        <div className="details-main">
          <section className="content-card">
            <p className="eyebrow">The role</p>
            <h2>Job Description</h2>
            <p className="body-copy">{job.description}</p>

            <h3>Key Responsibilities</h3>
            <ul className="check-list">
              {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section className="content-card">
            <p className="eyebrow">What you'll need</p>
            <h2>Required Skills</h2>
            <p className="body-copy">Skills and qualifications for this role.</p>
            <div className="detail-skills">
              {job.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
            </div>

            <div className="qualifications">
              <h3>Qualifications</h3>
              <ul>
                {job.qualifications.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </section>

          <section className="content-card company-card">
            <div className="company-heading">
              <div className="detail-company-mark small-mark" aria-hidden="true">{job.initial}</div>
              <div>
                <p className="eyebrow">Meet the employer</p>
                <h2>About {job.company}</h2>
                <p className="muted-copy">Company background · Sample profile</p>
              </div>
            </div>
            <p className="body-copy">{job.companyDescription}</p>
            <dl className="company-facts">
              <div><dt>Industry</dt><dd>{job.industry}</dd></div>
              <div><dt>Work arrangement</dt><dd>{job.workplace}</dd></div>
              <div><dt>Location</dt><dd>{job.location}</dd></div>
              <div><dt>Company website</dt><dd>Not provided</dd></div>
            </dl>
          </section>
        </div>

        <aside className="details-sidebar">
          <section className="content-card overview-card">
            <h2>Job Overview</h2>
            <p className="muted-copy">A quick summary of this role</p>
            <dl className="overview-list">
              <div><dt>Employment Type</dt><dd>{job.type}</dd></div>
              <div><dt>Experience Level</dt><dd>{job.experience}</dd></div>
              <div><dt>Work Location</dt><dd>{job.workplace}</dd></div>
              <div><dt>Location</dt><dd>{job.location}</dd></div>
              <div><dt>Monthly Salary</dt><dd className="salary-value">{job.salaryLabel}</dd></div>
              <div><dt>Company</dt><dd>{job.company}</dd></div>
            </dl>
          </section>

          <section className="track-card">
            <div className="track-icon" aria-hidden="true">✓</div>
            <h2>Track this opportunity</h2>
            <p>Keep your job search organized by adding this opportunity to your tracker.</p>
            <button className="button button-primary" type="button" aria-pressed={isTracked} onClick={toggleTracked}>
              {isTracked ? "Added to Tracker" : "Add to Tracker"}
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}