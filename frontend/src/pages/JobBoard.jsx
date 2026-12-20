import { useCallback, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard.jsx";
import Button from "../components/Button";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import { useAppContext } from "../context/AppContext";

const workModes = ["Remote", "Hybrid", "On-site"];
const jobTypes = ["Internship", "Full-time", "Part-time", "Contract"];

const experienceOptions = ["Entry level", "Mid-level", "Senior"].map(
  (level) => ({ value: level, label: level })
);

const salaryOptions = [
  { value: "10000", label: "EGP 10,000+" },
  { value: "20000", label: "EGP 20,000+" },
  { value: "30000", label: "EGP 30,000+" },
  { value: "unspecified", label: "Not specified" },
];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "salary", label: "Salary" },
  { value: "title", label: "Job title" },
];

export default function JobBoard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    jobs: apiJobs,
    loading,
    error,
    fetchJobs,
    isJobTracked,
    toggleTrackedJob,
  } = useAppContext();

  const [pendingJobIds, setPendingJobIds] = useState([]);
  const [saveError, setSaveError] = useState("");
  const pendingJobIdsRef = useRef(new Set());

  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [selectedModes, setSelectedModes] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [experience, setExperience] = useState("");
  const [salary, setSalary] = useState("");
  const [sortBy, setSortBy] = useState("");

  const jobs = useMemo(() => apiJobs.map((job, index) => ({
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
  })), [apiJobs]);

  const handleToggleSave = useCallback(async (job) => {
    if (pendingJobIdsRef.current.has(job.id)) return;

    pendingJobIdsRef.current.add(job.id);
    setSaveError("");
    setPendingJobIds((ids) => [...ids, job.id]);

    try {
      await toggleTrackedJob(job);
   } catch {
    setSaveError("Couldn't update your tracker. Please try again.");
   } finally {
     pendingJobIdsRef.current.delete(job.id);
     setPendingJobIds((ids) => ids.filter((id) => id !== job.id));
   }
  }, [toggleTrackedJob]);

  const filteredJobs = useMemo(() => {
    const query = keyword.trim().toLowerCase();
    const place = location.trim().toLowerCase();

    const matches = jobs.filter((job) => {
      const searchableText = [
        job.title,
        job.company,
        job.summary,
        job.description,
        ...(job.skills || []),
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
        !salary ||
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
    jobs,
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

  function clearFilters() {
    setKeyword("");
    setLocation("");
    setSelectedModes([]);
    setSelectedTypes([]);
    setExperience("");
    setSalary("");
    setSortBy("");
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
            <InputField
              label="Job title, skills, or tech stack"
              name="keyword"
              type="search"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="e.g. Python, Backend Developer"
            />

            <InputField
              label="Location"
              name="location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="e.g. Cairo or Remote"
            />

            <Button type="submit">Search Jobs</Button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-start gap-7 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Filters</h2>
              <Button variant="secondary" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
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
              <SelectField
                label="Experience level"
                name="experience"
                value={experience}
                onChange={(event) => setExperience(event.target.value)}
                options={experienceOptions}
                placeholder="All experience levels"
              />
            </div>

            <div className="mt-6">
              <SelectField
                label="Minimum monthly salary"
                name="salary"
                value={salary}
                onChange={(event) => setSalary(event.target.value)}
                options={salaryOptions}
                placeholder="Any salary"
              />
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
                <SelectField
                  label="Sort by"
                  name="sort"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  options={sortOptions}
                  placeholder="Recommended"
                />
              </div>
            </div>

            {saveError && <p role="alert" className="mb-4 text-sm text-red-700">{saveError}</p>}

            {loading.jobs ? (
              <p role="status" className="rounded-2xl bg-white p-6 text-slate-600 shadow-sm">
                Loading jobs…
              </p>
            ) : error.jobs ? (
              <div role="alert" className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="text-red-700">Couldn't load jobs. Please try again.</p>
                <div className="mt-4">
                  <Button onClick={fetchJobs}>Try again</Button>
                </div>
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={isJobTracked(job.id)}
                    isSaving={pendingJobIds.includes(job.id)}
                    onToggleSave={handleToggleSave}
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
                <div className="mt-5 flex justify-center">
                  <Button onClick={clearFilters}>Clear filters</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}