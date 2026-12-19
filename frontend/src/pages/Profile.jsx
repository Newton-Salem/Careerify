
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Button from "../components/Button";
import Sidebar from "../components/Sidebar";

const cardClass =
  "bg-white border border-slate-200 rounded-xl shadow-sm p-6";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

const buttonClass =
  "rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition";

const personalFields = [
  { name: "name", label: "Full Name" },
  { name: "location", label: "Location" },
  { name: "phone", label: "Phone Number", type: "tel" }
];

const careerFields = [
  { name: "desiredRole", label: "Desired Role" },
  { name: "experienceLevel", label: "Experience Level" },
  { name: "preferredWorkType", label: "Preferred Work Type" },
  { name: "preferredLocation", label: "Preferred Location" },
  { name: "expectedSalary", label: "Expected Salary Range" }
];

const notificationOptions = [
  { key: "jobRecommendations", label: "Job recommendations" },
  { key: "interviewReminders", label: "Interview reminders" },
  { key: "applicationUpdates", label: "Application status updates" },
  { key: "weeklySummary", label: "Weekly career summary" }
];

function ProfileField({
  name,
  label,
  value,
  editing,
  onChange,
  type = "text"
}) {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-lg p-4">

      <label
        htmlFor={editing ? `profile-${name}` : undefined}
        className="block text-xs text-slate-600 mb-2"
      >
        {label}
      </label>

      {editing ? (
        <input
          id={`profile-${name}`}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={name === "name"}
          className={inputClass}
        />
      ) : (
        <p className="text-sm font-medium break-words">
          {value || "Not specified"}
        </p>
      )}

    </div>
  );
}

function Profile() {

  // Phase 4: Get profile API functions and states
  const {
    user,
    logout,
    updateProfile,
    fetchProfile,
    loading,
    error,
    profileReady
  } = useAppContext();

  const navigate = useNavigate();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#f6f7fc] text-slate-800">

      <Sidebar />

      <main className="flex-1 min-w-0 p-5 lg:p-8">

        {!user ? (

          <section className={`${cardClass} text-center`}>

            <h1 className="text-2xl font-semibold mb-3">
              Profile & Settings
            </h1>

            <p className="text-slate-500 mb-5">
              Please log in to view your profile.
            </p>

            <Link to="/login" className={buttonClass}>
              Log in
            </Link>

          </section>

        ) : loading.profile ? (

          /* Phase 4: Profile loading state */

          <section
            role="status"
            className={`${cardClass} text-center`}
          >

            <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-100 border-t-indigo-600 mx-auto mb-4" />

            <p className="text-slate-600">
              Loading your profile...
            </p>

          </section>

        ) : error.profile ? (

          /* Phase 4: Profile error state and retry */

          <section
            role="alert"
            className={`${cardClass} text-center`}
          >

            <p className="text-red-600 font-semibold">
              Unable to load your profile.
            </p>

            <p className="text-sm text-slate-500 mt-2 mb-5">
              {error.profile}
            </p>

            <button
              type="button"
              onClick={fetchProfile}
              className={buttonClass}
            >
              Try Again
            </button>

          </section>

        ) : !profileReady ? (

          <section
            role="status"
            className={`${cardClass} text-center`}
          >
            Loading your profile...
          </section>

        ) : (

          <ProfileContent
            key={user.id}
            user={user}
            updateProfile={updateProfile}
            onLogout={() => {
              logout();
              navigate("/login", { replace: true });
            }}
          />

        )}

      </main>

    </div>
  );
}

function ProfileContent({ user, updateProfile, onLogout }) {

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Phase 4: Track profile saving state
  const [saving, setSaving] = useState(false);

  const skills = Array.isArray(user.skills)
    ? user.skills
    : [];

  const notifications = {
    jobRecommendations: true,
    interviewReminders: true,
    applicationUpdates: true,
    weeklySummary: false,
    ...user.notifications
  };

  const initials = (user.name || "Job Seeker")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  function handleEdit() {

    if (saving) return;

    const initialData = {};

    [...personalFields, ...careerFields].forEach((field) => {
      initialData[field.name] = user[field.name] || "";
    });

    setFormData({
      ...initialData,
      linkedin: user.linkedin || "",
      skills: skills.join(", ")
    });

    setMessage("");
    setError("");
    setIsEditing(true);
  }

  function handleChange(event) {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
  }

  // Phase 4: Save edited profile using PATCH
  async function handleSave(event) {

    event.preventDefault();

    if (saving) return;

    if (!formData.name.trim()) {
      setError("Full name is required.");
      return;
    }

    if (formData.linkedin.trim()) {
      try {

        const url = new URL(formData.linkedin);

        const validDomain =
          url.hostname === "linkedin.com" ||
          url.hostname.endsWith(".linkedin.com");

        if (url.protocol !== "https:" || !validDomain) {
          throw new Error("Invalid LinkedIn URL");
        }

      } catch {
        setError("Please enter a valid HTTPS LinkedIn URL.");
        return;
      }
    }

    const updatedSkills = [
      ...new Set(
        formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      )
    ];

    // Phase 4: Handle API success and failure
    try {

      setSaving(true);
      setError("");
      setMessage("");

      await updateProfile({
        ...formData,
        name: formData.name.trim(),
        linkedin: formData.linkedin.trim(),
        skills: updatedSkills
      });

      setIsEditing(false);
      setMessage("Profile updated successfully.");

    } catch (err) {

      setError(err.message || "Failed to update profile.");

    } finally {

      setSaving(false);

    }
  }

  function handleCancel() {

    if (saving) return;

    setIsEditing(false);
    setError("");
    setMessage("");
  }

  function handleResumeUpload(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please select a PDF file.");
      event.target.value = "";
      return;
    }

    setResume(file);
    setError("");
    setMessage("Resume selected successfully.");

    event.target.value = "";
  }

  function handleRemoveResume() {

    setResume(null);
    setMessage("Resume removed.");
  }

  // Phase 4: Save notification preferences using PATCH
  async function toggleNotification(key) {

    if (saving) return;

    try {

      setSaving(true);
      setError("");
      setMessage("");

      await updateProfile({
        notifications: {
          ...notifications,
          [key]: !notifications[key]
        }
      });

      setMessage("Notification preferences updated.");

    } catch (err) {

      setError(
        err.message || "Failed to update notification preferences."
      );

    } finally {

      setSaving(false);

    }
  }

  function getFieldValue(name) {

    return isEditing
      ? formData[name] || ""
      : user[name] || "";
  }

  return (
    <div className="max-w-6xl mx-auto">

      {/* Page Heading */}

      <section className="mb-7">

        <p className="text-xs tracking-wider font-bold text-indigo-600 uppercase">
          Account Preferences
        </p>

        <h1 className="text-3xl font-semibold text-slate-900 mt-2">
          Profile & Settings
        </h1>

        <p className="text-sm text-slate-500 mt-2">
          Manage your personal information and career preferences.
        </p>

      </section>

      {/* Feedback Messages */}

      {/* Phase 4: Saving feedback */}

      {saving && (
        <div
          role="status"
          className="mb-5 rounded-lg border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-700"
        >
          Saving your changes...
        </div>
      )}

      {message && (
        <div
          role="status"
          className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          {message}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Profile Header */}

      <section className={`${cardClass} mb-5`}>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

          <div className="flex items-center gap-5 min-w-0">

            <div className="w-16 h-16 shrink-0 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-md">
              {initials}
            </div>

            <div className="min-w-0">

              <h2 className="text-xl font-semibold break-words">
                {user.name || "Job Seeker"}
              </h2>

              <span className="inline-block mt-1 text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                Job Seeker
              </span>

              <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-3">

                <span>
                  {user.location || "Location not specified"}
                </span>

                <span className="break-all">
                  {user.email}
                </span>

              </div>

            </div>

          </div>

          {!isEditing && (
            <Button
              size="sm"
              onClick={handleEdit}
              disabled={saving}
            >
              Edit Profile
            </Button>
          )}

        </div>

      </section>

      <form onSubmit={handleSave}>

        {/* Phase 4: Disable form fields during saving */}

        <fieldset disabled={saving} className="min-w-0">

          {/* Personal Information */}

          <section className={`${cardClass} mb-5`}>

            <h2 className="font-semibold">
              Personal Information
            </h2>

            <p className="text-xs text-slate-500 mt-1 mb-5">
              Your contact and account details
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {personalFields.map((field) => (
                <ProfileField
                  key={field.name}
                  {...field}
                  value={getFieldValue(field.name)}
                  editing={isEditing}
                  onChange={handleChange}
                />
              ))}

              <div className="bg-slate-50 border border-slate-100 rounded-lg p-4">

                <p className="text-xs text-slate-600">
                  Email Address
                </p>

                <p className="text-sm font-medium mt-2 break-all">
                  {user.email}
                </p>

              </div>

            </div>

          </section>

          {/* Career Documents & Links */}

          <section className={`${cardClass} mb-5`}>

            <h2 className="font-semibold">
              Career Documents & Links
            </h2>

            <p className="text-xs text-slate-500 mt-1 mb-6">
              Keep your resume and professional profile up to date
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* CV */}

              <div>

                <h3 className="text-sm font-semibold mb-3">
                  CV / Resume
                </h3>

                <div className="border border-slate-200 rounded-lg p-4 flex items-center justify-between gap-3">

                  <div className="flex items-center gap-3 min-w-0">

                    <div className="w-10 h-10 shrink-0 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center font-bold text-xs">
                      PDF
                    </div>

                    <div className="min-w-0">

                      <p className="text-sm font-medium break-all">
                        {resume ? resume.name : "No resume selected"}
                      </p>

                      <p className="text-xs text-slate-500">
                        Local PDF selection
                      </p>

                    </div>

                  </div>

                  {resume && (
                    <button
                      type="button"
                      onClick={handleRemoveResume}
                      className="text-rose-600 text-xs font-semibold"
                    >
                      Remove
                    </button>
                  )}

                </div>

                <label
                  htmlFor="resume-upload"
                  className="block text-xs text-slate-600 mt-3 mb-2"
                >
                  {resume ? "Replace CV" : "Upload CV"}
                </label>

                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleResumeUpload}
                  className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-indigo-700"
                />

                <p className="text-xs text-slate-500 mt-2">
                  Files are selected locally and are not uploaded to a server.
                </p>

              </div>

              {/* LinkedIn */}

              <div>

                <h3 className="text-sm font-semibold mb-3">
                  LinkedIn Profile
                </h3>

                <ProfileField
                  name="linkedin"
                  label="LinkedIn URL"
                  type="url"
                  value={getFieldValue("linkedin")}
                  editing={isEditing}
                  onChange={handleChange}
                />

              </div>

            </div>

          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">

            {/* Career Preferences */}

            <article className={cardClass}>

              <h2 className="font-semibold">
                Career Preferences
              </h2>

              <p className="text-xs text-slate-500 mt-1 mb-5">
                Help us personalize job recommendations
              </p>

              <div className="space-y-3">

                {careerFields.map((field) => (
                  <ProfileField
                    key={field.name}
                    {...field}
                    value={getFieldValue(field.name)}
                    editing={isEditing}
                    onChange={handleChange}
                  />
                ))}

              </div>

            </article>

            {/* Skills */}

            <article className={cardClass}>

              <h2 className="font-semibold">
                Skills
              </h2>

              <p className="text-xs text-slate-500 mt-1 mb-5">
                Technologies in your professional toolkit
              </p>

              {isEditing ? (

                <div>

                  <label
                    htmlFor="skills"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Skills
                  </label>

                  <textarea
                    id="skills"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="HTML, CSS, JavaScript, React"
                    rows={4}
                    className={inputClass}
                  />

                  <p className="text-xs text-slate-500 mt-2">
                    Separate each skill with a comma.
                  </p>

                </div>

              ) : (

                <div className="flex flex-wrap gap-2">

                  {skills.length > 0 ? (

                    skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-lg text-xs"
                      >
                        {skill}
                      </span>
                    ))

                  ) : (

                    <p className="text-sm text-slate-500">
                      No skills added yet.
                    </p>

                  )}

                </div>

              )}

            </article>

          </section>

          {/* Save and Cancel Buttons */}

          {/* Phase 4: Disable buttons and show saving text */}

          {isEditing && (
            <div className="flex flex-wrap justify-end gap-3 mb-5">

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                size="sm"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </Button>

            </div>
          )}

        </fieldset>

      </form>

      {/* Notifications */}

      <section className={`${cardClass} mb-5`}>

        <h2 className="font-semibold">
          Notifications
        </h2>

        <p className="text-xs text-slate-500 mt-1 mb-4">
          Choose which updates you want to receive
        </p>

        <div className="divide-y divide-slate-100">

          {notificationOptions.map((option) => (

            <div
              key={option.key}
              className="py-4 flex items-center justify-between gap-4"
            >

              <p className="text-sm font-medium">
                {option.label}
              </p>

              <button
                type="button"
                role="switch"
                aria-checked={notifications[option.key]}
                aria-label={option.label}
                onClick={() => toggleNotification(option.key)}
                disabled={saving}
                className={`relative w-11 h-6 shrink-0 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50 ${
                  notifications[option.key]
                    ? "bg-indigo-600"
                    : "bg-slate-300"
                }`}
              >

                <span
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    notifications[option.key]
                      ? "translate-x-5"
                      : "translate-x-0"
                  }`}
                />

              </button>

            </div>

          ))}

        </div>

      </section>

      {/* Account Settings */}

      <section className={cardClass}>

        <div className="flex flex-col md:flex-row gap-5 md:items-center md:justify-between">

          <div>

            <h2 className="font-semibold">
              Account Settings
            </h2>

            <p className="text-xs text-slate-500 mt-1">
              Manage your account access
            </p>

          </div>

          <Button
            variant="danger"
            size="sm"
            onClick={onLogout}
            disabled={saving}
          >
            Sign Out
          </Button>

        </div>

      </section>

    </div>
  );
}

export default Profile;
