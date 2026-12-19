
import Button from "./Button";
import SelectField from "./SelectField";

const typeLabels = {
  "full-time": "Full-time",
  remote: "Remote",
  internship: "Internship",
  contract: "Contract",
};

const statuses = [
  { value: "Saved", label: "Saved" },
  { value: "Applied", label: "Applied" },
  { value: "Interviewing", label: "Interviewing" },
  { value: "Offered", label: "Offered" },
  { value: "Rejected", label: "Rejected" },
  { value: "Closed", label: "Closed" },
];

const statusColors = {
  Saved: "bg-slate-100 text-slate-700",
  Applied: "bg-blue-50 text-blue-700",
  Interviewing: "bg-amber-50 text-amber-800",
  Offered: "bg-emerald-50 text-emerald-800",
  Rejected: "bg-red-50 text-red-700",
  Closed: "bg-gray-100 text-gray-700",
};

export default function ApplicationCard({
  application,
  onStatusChange,
  onDelete,
  onEdit,
  isBusy = false,
}) {
  const statusClass =
    statusColors[application.status] ||
    "bg-slate-100 text-slate-700";

  const typeLabel =
    typeLabels[application.employmentType] ||
    typeLabels[application.type?.toLowerCase()];

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">

      {/* Company */}
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {application.company}
      </p>

      {/* Job Title */}
      <h3 className="mt-1 font-semibold text-slate-900">
        {application.jobTitle}
      </h3>

      {/* Location and type */}
      <p className="mt-2 text-sm text-slate-600">
        {application.location || "Location not specified"}
        {typeLabel && ` · ${typeLabel}`}
      </p>

      {/* Date */}
      <div className="mt-4 border-t border-slate-100 pt-3">
        <p className="text-xs text-slate-500">
          Date applied: {application.appliedDate || "Not specified"}
        </p>
      </div>

      {/* Status */}
      <div className="mt-3">
        <SelectField
          label="Application Status"
          name={`status-${application.id}`}
          value={application.status}
          onChange={(e) =>
            onStatusChange(application.id, e.target.value)
          }
          options={statuses}
          placeholder="Select status"
          className={statusClass}
          disabled={isBusy}
        />
      </div>

      {/* Actions */}
      <div className="mt-4 flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          className="flex-1 border-indigo-200 text-indigo-600 hover:bg-indigo-50"
          onClick={() => onEdit(application.id)}
          disabled={isBusy}
        >
          Edit
        </Button>

        <Button
          variant="danger"
          size="sm"
          className="flex-1"
          onClick={() => onDelete(application.id)}
          disabled={isBusy}
        >
          {isBusy ? "Please wait..." : "Delete"}
        </Button>
      </div>

    </article>
  );
}
