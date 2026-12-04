import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard.jsx";
import jobsData from "../data/jobs.json";

const workModes = ["Remote", "Hybrid", "On-site"];
const jobTypes = ["Internship", "Full-time", "Part-time", "Contract"];
const experienceLevels = ["Entry level", "Mid-level", "Senior"];

const jobs = jobsData.map((job, index) => ({
  ...job,
  colorClass: ["mark-indigo", "mark-blue", "mark-violet"][index % 3],
  badgeClass: ["badge-indigo", "badge-blue", "badge-violet"][index % 3],
}));

function readSavedJobs() {
  try {
    return JSON.parse(localStorage.getItem("careerify-saved-jobs") || "[]");
  } catch {
    return [];
  }
}

export default function JobBoard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [selectedModes, setSelectedModes] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [experience, setExperience] = useState("");
  const [salary, setSalary] = useState("any");
  const [sortBy, setSortBy] = useState("recommended");
  const [savedJobs, setSavedJobs] = useState(readSavedJobs);

  const filteredJobs = useMemo(() => {
    const query = keyword.trim().toLowerCase();
    const place = location.trim().toLowerCase();

    const matches = jobs.filter((job) => {
      const searchableText = [
        job.title,
        job.company,
        job.summary,
        job.description,
        ...job.skills,
      ].join(" ").toLowerCase();

      const matchesKeyword = !query || searchableText.includes(query);
      const matchesLocation =
        !place ||
        job.location.toLowerCase().includes(place) ||
        job.workplace.toLowerCase().includes(place);
      const matchesMode =
        selectedModes.length === 0 || selectedModes.includes(job.workplace);
      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(job.type);
      const matchesExperience = !experience || job.experience === experience;
      const matchesSalary =
        salary === "any" ||
        (salary === "unspecified" && job.salaryMax === null) ||
        (salary !== "unspecified" && job.salaryMax !== null && job.salaryMax >= Number(salary));

      return (
        matchesKeyword &&
        matchesLocation &&
        matchesMode &&
        matchesType &&
        matchesExperience &&
        matchesSalary
      );
    });

    if (sortBy === "title") {
      matches.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "newest") {
      matches.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
    } else if (sortBy === "salary") {
      matches.sort((a, b) => (b.salaryMax || 0) - (a.salaryMax || 0));
    }

    return matches;
  }, [keyword, location, selectedModes, selectedTypes, experience, salary, sortBy]);

  function toggleItem(value, list, setList) {
    setList(list.includes(value)
      ? list.filter((item) => item !== value)
      : [...list, value]);
  }

  function toggleSavedJob(jobId) {
    setSavedJobs((current) => {
      const next = current.includes(jobId)
        ? current.filter((id) => id !== jobId)
        : [...current, jobId];
      localStorage.setItem("careerify-saved-jobs", JSON.stringify(next));
      return next;
    });
  }

  function clearFilters() {
    setKeyword("");
    setLocation("");
    setSelectedModes([]);
    setSelectedTypes([]);
    setExperience("");
    setSalary("any");
    setSortBy("recommended");
    setSearchParams({});
  }

  function handleSearch(event) {
    event.preventDefault();
    const next = {};
    if (keyword.trim()) next.q = keyword.trim();
    if (location.trim()) next.location = location.trim();
    setSearchParams(next);
  }

  return (
    <>
      <section className="board-hero">
        <div className="page-width hero-inner">
          <p className="eyebrow">Explore opportunities</p>
          <h1>Find your next opportunity</h1>
          <p className="hero-copy">
            Discover jobs and internships that match your skills,
            preferred work environment, and career goals.
          </p>

          <form className="search-panel" onSubmit={handleSearch}>
            <div className="search-field">
              <label htmlFor="job-keyword">Job title, skills, or tech stack</label>
              <input
                id="job-keyword"
                type="search"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="e.g. Python, Backend Developer"
              />
            </div>

            <div className="search-field">
              <label htmlFor="job-location">Location</label>
              <input
                id="job-location"
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="e.g. Cairo or Remote"
              />
            </div>

            <button className="button button-primary search-button" type="submit">
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      <section className="page-width board-content">
        <div className="board-layout">
          <aside className="filter-panel">
            <div className="filter-heading">
              <h2>Filters</h2>
              <button className="text-button" type="button" onClick={clearFilters}>
                Clear all
              </button>
            </div>

            <fieldset className="filter-group">
              <legend>Work location</legend>
              {workModes.map((mode) => (
                <label className="check-row" key={mode}>
                  <input
                    type="checkbox"
                    checked={selectedModes.includes(mode)}
                    onChange={() => toggleItem(mode, selectedModes, setSelectedModes)}
                  />
                  {mode}
                </label>
              ))}
            </fieldset>

            <div className="filter-group">
              <label className="filter-label" htmlFor="experience-filter">
                Experience level
              </label>
              <select
                id="experience-filter"
                value={experience}
                onChange={(event) => setExperience(event.target.value)}
              >
                <option value="">All experience levels</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label" htmlFor="salary-filter">
                Minimum monthly salary
              </label>
              <select
                id="salary-filter"
                value={salary}
                onChange={(event) => setSalary(event.target.value)}
              >
                <option value="any">Any salary</option>
                <option value="10000">EGP 10,000+</option>
                <option value="20000">EGP 20,000+</option>
                <option value="30000">EGP 30,000+</option>
                <option value="unspecified">Not specified</option>
              </select>
            </div>

            <fieldset className="filter-group">
              <legend>Employment type</legend>
              {jobTypes.map((type) => (
                <label className="check-row" key={type}>
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() => toggleItem(type, selectedTypes, setSelectedTypes)}
                  />
                  {type}
                </label>
              ))}
            </fieldset>
          </aside>

          <div className="results-column">
            <div className="results-heading">
              <div>
                <p className="eyebrow">Explore opportunities</p>
                <h2>Latest Opportunities</h2>
                <p className="muted-copy">
                  Showing {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"}
                </p>
              </div>

              <div className="sort-control">
                <label htmlFor="sort-jobs">Sort by</label>
                <select id="sort-jobs" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                  <option value="recommended">Recommended</option>
                  <option value="newest">Newest</option>
                  <option value="salary">Salary</option>
                  <option value="title">Job title</option>
                </select>
              </div>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="job-list">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={savedJobs.includes(job.id)}
                    onToggleSave={toggleSavedJob}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">⌕</span>
                <h3>No jobs found</h3>
                <p>Try another keyword or clear a filter to see more opportunities.</p>
                <button className="button button-primary" type="button" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
