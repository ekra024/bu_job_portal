
import { useMemo, useState } from "react";
import {
  FaCheckCircle,
  FaFileAlt,
  FaCalendarAlt,
  FaClipboardCheck,
  FaSearch,
  FaEye,
  FaTimes,
  FaBuilding,
  FaUserShield,
  FaExclamationTriangle,
} from "react-icons/fa";

const completedTaskData = [
  {
    id: "AUD-2026-010",
    title: "Payment Information Audit",
    type: "Payment Record Review",
    circular: "Lecturer Recruitment - Mathematics",
    department: "Department of Mathematics",
    module: "Payment Verification",
    assignedBy: "Register Office",
    assignedDate: "01 Dec 2026",
    completedDate: "07 Dec 2026",
    deadline: "08 Dec 2026",
    reportId: "ARPT-2026-010",
    reportStatus: "Submitted",
    recordsReviewed: 10,
    findings: 2,
    outcome: "Discrepancies Found",
    summary:
      "The assigned payment records were reviewed. Two records require further administrative examination due to missing or inconsistent payment reference information.",
    observations: [
      "Two payment records had incomplete reference information.",
      "The remaining assigned records contained the required information for this audit scope.",
      "The observations were submitted to the Register Office for further review.",
    ],
  },
  {
    id: "AUD-2026-009",
    title: "Document Completeness Audit",
    type: "Document Verification",
    circular: "Administrative Officer Recruitment",
    department: "Department of Administration",
    module: "Recruitment Applications",
    assignedBy: "Register Office",
    assignedDate: "25 Nov 2026",
    completedDate: "02 Dec 2026",
    deadline: "03 Dec 2026",
    reportId: "ARPT-2026-009",
    reportStatus: "Submitted",
    recordsReviewed: 14,
    findings: 3,
    outcome: "Observations Submitted",
    summary:
      "Required document categories were reviewed for the assigned records. Three records had missing or unreadable document observations.",
    observations: [
      "Three assigned records had document completeness issues.",
      "No applicant document was modified during the audit.",
      "The observations were submitted to the Register Office.",
    ],
  },
  {
    id: "AUD-2026-008",
    title: "Recruitment Activity Log Review",
    type: "Audit Trail Review",
    circular: "Office Assistant Recruitment",
    department: "Register Office",
    module: "Recruitment Activity Logs",
    assignedBy: "Register Office",
    assignedDate: "20 Nov 2026",
    completedDate: "27 Nov 2026",
    deadline: "28 Nov 2026",
    reportId: "ARPT-2026-008",
    reportStatus: "Submitted",
    recordsReviewed: 18,
    findings: 0,
    outcome: "No Issues Identified",
    summary:
      "The assigned recruitment activity logs were reviewed. No missing or inconsistent activity information was identified within the assigned scope.",
    observations: [
      "The assigned activity entries contained the required information.",
      "No missing activity descriptions were identified.",
      "The audit report was submitted to the Register Office.",
    ],
  },
  {
    id: "AUD-2026-007",
    title: "Department Verification Record Audit",
    type: "Verification Audit",
    circular: "Lecturer Recruitment - Physics",
    department: "Department of Physics",
    module: "Department Verification",
    assignedBy: "Register Office",
    assignedDate: "15 Nov 2026",
    completedDate: "22 Nov 2026",
    deadline: "23 Nov 2026",
    reportId: "ARPT-2026-007",
    reportStatus: "Submitted",
    recordsReviewed: 9,
    findings: 1,
    outcome: "Observation Submitted",
    summary:
      "The assigned department verification records were reviewed. One record required additional supporting remarks.",
    observations: [
      "One verification record had incomplete supporting remarks.",
      "The original department decision was not changed.",
      "The observation was submitted to the Register Office.",
    ],
  },
];

const outcomeStyles = {
  "Discrepancies Found": "bg-red-50 text-red-700 border-red-200",
  "Observations Submitted": "bg-amber-50 text-amber-700 border-amber-200",
  "Observation Submitted": "bg-amber-50 text-amber-700 border-amber-200",
  "No Issues Identified": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const SummaryCard = ({ title, value, icon: Icon, color }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="mt-2 text-2xl font-bold text-slate-800">{value}</h3>
      </div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
        <Icon size={21} />
      </div>
    </div>
  </div>
);

const CompletedTaskDetailsModal = ({ task, onClose }) => {
  if (!task) return null;

  return (
    <div
      className="fixed inset-0 z-70 flex items-center justify-center bg-slate-950/50 p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Completed Task Details
            </p>
            <h2 className="mt-2 text-lg font-bold text-slate-800 sm:text-xl">
              {task.title}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{task.id}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <FaTimes />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          {/* Report Information */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-emerald-700">
                  Audit Report Reference
                </p>
                <h3 className="mt-1 text-lg font-bold text-emerald-900">
                  {task.reportId}
                </h3>
                <p className="mt-1 text-xs text-emerald-700">
                  Report status: {task.reportStatus}
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-emerald-700">
                <FaCheckCircle />
                Completed
              </span>
            </div>
          </div>

          {/* Task Information */}
          <div>
            <h3 className="mb-3 font-semibold text-slate-800">
              Task Information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ["Task Type", task.type],
                ["Module", task.module],
                ["Related Circular", task.circular],
                ["Department / Office", task.department],
                ["Assigned By", task.assignedBy],
                ["Records Reviewed", `${task.recordsReviewed} records`],
                ["Assigned Date", task.assignedDate],
                ["Deadline", task.deadline],
                ["Completed Date", task.completedDate],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Result */}
          <div>
            <h3 className="font-semibold text-slate-800">Audit Result</h3>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  outcomeStyles[task.outcome] ||
                  "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {task.outcome}
              </span>

              <span className="text-sm text-slate-500">
                {task.findings} finding(s) recorded
              </span>
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              {task.summary}
            </p>
          </div>

          {/* Observations */}
          <div>
            <h3 className="flex items-center gap-2 font-semibold text-slate-800">
              <FaClipboardCheck className="text-blue-700" />
              Submitted Observations
            </h3>

            <ul className="mt-3 space-y-3">
              {task.observations.map((observation, index) => (
                <li
                  key={index}
                  className="flex gap-3 rounded-lg border border-slate-200 p-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-slate-600">
                    {observation}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Read-only Notice */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex gap-2">
              <FaExclamationTriangle className="mt-0.5 shrink-0 text-amber-700" />
              <div>
                <h3 className="text-sm font-semibold text-amber-900">
                  Read-only Completed Record
                </h3>
                <p className="mt-1 text-xs leading-5 text-amber-800">
                  Completed task records and submitted audit reports cannot be
                  edited or deleted by the Audit user. Any further action must
                  follow the Register Office's authorized workflow.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end border-t border-slate-200 p-4 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const CompletedTasks = () => {
  const [tasks] = useState(completedTaskData);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [outcomeFilter, setOutcomeFilter] = useState("All");
  const [selectedTask, setSelectedTask] = useState(null);

  const taskTypes = [...new Set(tasks.map((task) => task.type))];
  const outcomes = [...new Set(tasks.map((task) => task.outcome))];

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        task.id.toLowerCase().includes(search) ||
        task.title.toLowerCase().includes(search) ||
        task.reportId.toLowerCase().includes(search) ||
        task.circular.toLowerCase().includes(search) ||
        task.department.toLowerCase().includes(search);

      const matchesType =
        typeFilter === "All" || task.type === typeFilter;

      const matchesOutcome =
        outcomeFilter === "All" || task.outcome === outcomeFilter;

      return matchesSearch && matchesType && matchesOutcome;
    });
  }, [tasks, searchTerm, typeFilter, outcomeFilter]);

  const totalRecords = tasks.reduce(
    (total, task) => total + task.recordsReviewed,
    0
  );

  const totalFindings = tasks.reduce(
    (total, task) => total + task.findings,
    0
  );

  const noIssueCount = tasks.filter(
    (task) => task.outcome === "No Issues Identified"
  ).length;

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FaCheckCircle className="text-emerald-600" />
            <span>Audit Workspace</span>
            <span>/</span>
            <span className="text-slate-700">Completed Tasks</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            Completed Tasks
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review your completed assignments and submitted audit reports.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
          <FaCheckCircle />
          Completed Records
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Completed Tasks"
          value={tasks.length}
          icon={FaCheckCircle}
          color="bg-emerald-50 text-emerald-700"
        />
        <SummaryCard
          title="Submitted Reports"
          value={tasks.filter((task) => task.reportStatus === "Submitted").length}
          icon={FaFileAlt}
          color="bg-blue-50 text-blue-700"
        />
        <SummaryCard
          title="Records Reviewed"
          value={totalRecords}
          icon={FaClipboardCheck}
          color="bg-indigo-50 text-indigo-700"
        />
        <SummaryCard
          title="Total Findings"
          value={totalFindings}
          icon={FaExclamationTriangle}
          color="bg-amber-50 text-amber-700"
        />
      </div>

      {/* Information Notice */}
      <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <FaUserShield className="mt-0.5 shrink-0 text-blue-700" />
        <div>
          <h3 className="text-sm font-semibold text-blue-900">
            Completed Task History
          </h3>
          <p className="mt-1 text-xs leading-5 text-blue-800">
            This page contains completed assignments and their submitted audit
            report summaries. Historical task records are read-only for Audit
            users.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4">
          <h2 className="font-semibold text-slate-800">Completed Task History</h2>
          <p className="mt-1 text-xs text-slate-500">
            Search and filter previously completed assignments.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search task, report ID, circular..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="All">All Task Types</option>
            {taskTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            value={outcomeFilter}
            onChange={(event) => setOutcomeFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="All">All Audit Outcomes</option>
            {outcomes.map((outcome) => (
              <option key={outcome} value={outcome}>
                {outcome}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Completed Tasks Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-1 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold text-slate-800">
            Completed Assignments
          </h2>
          <p className="text-xs text-slate-500">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-275 text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Task Information</th>
                <th className="px-5 py-4 font-semibold">Circular / Department</th>
                <th className="px-5 py-4 font-semibold">Report Reference</th>
                <th className="px-5 py-4 font-semibold">Completed Date</th>
                <th className="px-5 py-4 font-semibold">Audit Outcome</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <tr key={task.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {task.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{task.id}</p>
                      <p className="mt-1 text-xs text-blue-700">{task.type}</p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-700">
                        {task.circular}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                        <FaBuilding />
                        {task.department}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-blue-700">
                        {task.reportId}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs text-emerald-700">
                        <FaCheckCircle />
                        {task.reportStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <FaCalendarAlt className="text-slate-400" />
                        {task.completedDate}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                          outcomeStyles[task.outcome] ||
                          "border-slate-200 bg-slate-50 text-slate-700"
                        }`}
                      >
                        {task.outcome}
                      </span>
                      <p className="mt-1 text-xs text-slate-500">
                        {task.findings} finding(s)
                      </p>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        type="button"
                        onClick={() => setSelectedTask(task)}
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                      >
                        <FaEye />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center">
                    <FaFileAlt className="mx-auto text-3xl text-slate-300" />
                    <p className="mt-3 font-semibold text-slate-700">
                      No completed tasks found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or filter criteria.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Summary */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-800">
          Audit Outcome Summary
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg bg-emerald-50 p-4">
            <FaCheckCircle className="text-xl text-emerald-600" />
            <div>
              <p className="text-xs text-slate-600">No Issues Identified</p>
              <p className="mt-1 text-xl font-bold text-slate-800">
                {noIssueCount}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg bg-amber-50 p-4">
            <FaExclamationTriangle className="text-xl text-amber-600" />
            <div>
              <p className="text-xs text-slate-600">Tasks with Findings</p>
              <p className="mt-1 text-xl font-bold text-slate-800">
                {tasks.length - noIssueCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Notice */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-xs leading-5 text-amber-800">
          <strong>Demo data:</strong> Completed tasks and report information
          currently use local sample data. In the backend, submitted reports
          must be stored with their task reference, submission timestamp,
          assigned auditor, findings, and immutable audit history.
        </p>
      </div>

      {/* Details Modal */}
      <CompletedTaskDetailsModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </div>
  );
};

export default CompletedTasks;
