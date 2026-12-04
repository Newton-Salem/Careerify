import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard.jsx";
import jobsData from "../data/jobs.json";

const workModes = ["Remote", "Hybrid", "On-site"];
const jobTypes = ["Internship", "Full-time", "Part-time", "Contract"];
const experienceLevels = ["Entry level", "Mid-level", "Senior"];

const jobs = jobsData.map((job, index) => ({
  ...job,
  colorClass: [
    "bg-indigo-100 text-indigo-700",
    "bg-blue-100 text-blue-700",
    "bg-violet-100 text-violet-700",
  ][index % 3],
  badgeClass: [
    "bg-indigo-50 text-indigo-700",
    "bg-blue-50 text-blue-700",
    "bg-violet-50 text-violet-700",
  ][index % 3],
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
      ]
        .join(" ")
        .toLowerCase();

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
        (salary !== "unspecified" &&
          job.salaryMax !== null &&
          job.salaryMax >= Number(salary));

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
  }, [
    keyword,
    location,
    selectedModes,
    selectedTypes,
    experience,
    salary,
    sortBy,
  ]);

  function toggleItem(value, list, setList) {
    setList(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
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

  const inputClasses =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30";

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-indigo-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Explore opportunities
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Find your next opportunity
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Discover jobs and internships that match your skills, preferred
            work environment, and career goals.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_1fr_auto] md:items-end"
          >
            <div>
              <label
                htmlFor="job-keyword"
                className="text-sm font-semibold text-slate-700"
              >
                Job title, skills, or tech stack
              </label>
              <input
                id="job-keyword"
                type="search"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="e.g. Python, Backend Developer"
                className={inputClasses}
              />
            </div>

            <div>
              <label
                htmlFor="job-location"
                className="text-sm font-semibold text-slate-700"
              >
                Location
              </label>
              <input
                id="job-location"
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="e.g. Cairo or Remote"
                className={inputClasses}
              />
            </div>

            <button
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              type="submit"
            >
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-start gap-7 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Filters</h2>
              <button
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                type="button"
                onClick={clearFilters}
              >
                Clear all
              </button>
            </div>

            <fieldset className="mt-6 space-y-3">
              <legend className="mb-3 text-sm font-bold text-slate-700">
                Work location
              </legend>
              {workModes.map((mode) => (
                <label
                  className="flex items-center gap-3 text-sm text-slate-600"
                  key={mode}
                >
                  <input
                    className="h-4 w-4 accent-indigo-600"
                    type="checkbox"
                    checked={selectedModes.includes(mode)}
                    onChange={() =>
                      toggleItem(mode, selectedModes, setSelectedModes)
                    }
                  />
                  {mode}
                </label>
              ))}
            </fieldset>

            <div className="mt-6">
              <label
                className="text-sm font-bold text-slate-700"
                htmlFor="experience-filter"
              >
                Experience level
              </label>
              <select
                id="experience-filter"
                className={inputClasses}
                value={experience}
                onChange={(event) => setExperience(event.target.value)}
              >
                <option value="">All experience levels</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6">
              <label
                className="text-sm font-bold text-slate-700"
                htmlFor="salary-filter"
              >
                Minimum monthly salary
              </label>
              <select
                id="salary-filter"
                className={inputClasses}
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

            <fieldset className="mt-6 space-y-3">
              <legend className="mb-3 text-sm font-bold text-slate-700">
                Employment type
              </legend>
              {jobTypes.map((type) => (
                <label
                  className="flex items-center gap-3 text-sm text-slate-600"
                  key={type}
                >
                  <input
                    className="h-4 w-4 accent-indigo-600"
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() =>
                      toggleItem(type, selectedTypes, setSelectedTypes)
                    }
                  />
                  {type}
                </label>
              ))}
            </fieldset>
          </aside>

          <div>
            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                  Explore opportunities
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  Latest Opportunities
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Showing {filteredJobs.length}{" "}
                  {filteredJobs.length === 1 ? "job" : "jobs"}
                </p>
              </div>

              <div className="sm:w-48">
                <label
                  className="text-sm font-semibold text-slate-700"
                  htmlFor="sort-jobs"
                >
                  Sort by
                </label>
                <select
                  id="sort-jobs"
                  className={inputClasses}
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="newest">Newest</option>
                  <option value="salary">Salary</option>
                  <option value="title">Job title</option>
                </select>
              </div>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="space-y-4">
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
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
                <h3 className="text-lg font-bold text-slate-900">
                  No jobs found
                </h3>
                <p className="mt-2 text-slate-600">
                  Try another keyword or clear a filter to see more
                  opportunities.
                </p>
                <button
                  className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                  type="button"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}