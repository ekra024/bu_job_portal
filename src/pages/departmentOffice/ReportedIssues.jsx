
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaFilter,
  FaEye,
  FaExclamationTriangle,
  FaClock,
  FaCheckCircle,
  FaRedo,
} from "react-icons/fa";

const sampleReportedIssues = [
  {
    id: "ISS-2026-001",
    applicationId: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    circular: "Lecturer - Department of CSE",
    category: "Invalid Document",
    description:
      "The uploaded Bachelor's certificate is unclear. A readable copy of the original certificate is required.",
    relatedDocument: "Bachelor's Certificate",
    reportedDate: "08 Dec 2026",
    responsibleOfficer: "Department Office User",
    correctionStatus: "Resubmitted",
  },
  {
    id: "ISS-2026-002",
    applicationId: "APP-2026-004",
    applicantName: "Nusrat Jahan",
    circular: "Lecturer - Department of CSE",
    category: "Missing Information",
    description:
      "The applicant has not provided complete professional experience information.",
    relatedDocument: "Professional Experience",
    reportedDate: "09 Dec 2026",
    responsibleOfficer: "Department Office User",
    correctionStatus: "Awaiting Correction",
  },
  {
    id: "ISS-2026-003",
    applicationId: "APP-2026-006",
    applicantName: "Tanvir Hasan",
    circular: "Lecturer - Department of CSE",
    category: "Document Mismatch",
    description:
      "The name shown in the uploaded academic document does not match the application information.",
    relatedDocument: "Academic Certificate",
    reportedDate: "10 Dec 2026",
    responsibleOfficer: "Department Office User",
    correctionStatus: "Awaiting Correction",
  },
];

const statusStyles = {
  "Awaiting Correction": "bg-amber-100 text-amber-700",
  Resubmitted: "bg-blue-100 text-blue-700",
  Resolved: "bg-green-100 text-green-700",
};

const ReportedIssues = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedIssue, setSelectedIssue] = useState(null);

  const filteredIssues = useMemo(() => {
    return sampleReportedIssues.filter((issue) => {
      const searchMatch =
        issue.applicationId
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        issue.applicantName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        issue.id.toLowerCase().includes(searchTerm.toLowerCase());

      const categoryMatch =
        categoryFilter === "All" ||
        issue.category === categoryFilter;

      const statusMatch =
        statusFilter === "All" ||
        issue.correctionStatus === statusFilter;

      return searchMatch && categoryMatch && statusMatch;
    });
  }, [searchTerm, categoryFilter, statusFilter]);

  const totalIssues = sampleReportedIssues.length;
  const awaitingCorrection = sampleReportedIssues.filter(
    (issue) => issue.correctionStatus === "Awaiting Correction"
  ).length;
  const resubmitted = sampleReportedIssues.filter(
    (issue) => issue.correctionStatus === "Resubmitted"
  ).length;
  const resolved = sampleReportedIssues.filter(
    (issue) => issue.correctionStatus === "Resolved"
  ).length;

  const summaryCards = [
    {
      label: "Total Reported Issues",
      value: totalIssues,
      icon: FaExclamationTriangle,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Awaiting Correction",
      value: awaitingCorrection,
      icon: FaClock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Resubmitted",
      value: resubmitted,
      icon: FaRedo,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Resolved",
      value: resolved,
      icon: FaCheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Reported Issues
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor application issues reported by your department and
          track applicant corrections.
        </p>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <p className="text-sm leading-6 text-blue-800">
          <span className="font-semibold">Department:</span> Department
          of CSE. This page displays demo records for the assigned
          department only. Actual department-level access restrictions
          will be enforced by the backend.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.label}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-800">
                    {card.value}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.bg} ${card.color}`}
                >
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <FaFilter className="text-gray-500" />
          <h2 className="font-semibold text-gray-800">
            Search and Filter Issues
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search application, applicant or issue ID"
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Issue Categories</option>
            <option value="Incorrect Information">
              Incorrect Information
            </option>
            <option value="Missing Information">
              Missing Information
            </option>
            <option value="Invalid Document">Invalid Document</option>
            <option value="Document Mismatch">Document Mismatch</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Correction Statuses</option>
            <option value="Awaiting Correction">
              Awaiting Correction
            </option>
            <option value="Resubmitted">Resubmitted</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Issues Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-gray-800">
              Issue Records
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredIssues.length} issue(s) found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-262.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">Issue ID</th>
                <th className="px-5 py-4 font-semibold">Application</th>
                <th className="px-5 py-4 font-semibold">Applicant</th>
                <th className="px-5 py-4 font-semibold">Issue Category</th>
                <th className="px-5 py-4 font-semibold">Reported Date</th>
                <th className="px-5 py-4 font-semibold">Correction Status</th>
                <th className="px-5 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-700">
                      {issue.id}
                    </td>

                    <td className="px-5 py-4 font-medium text-blue-700">
                      {issue.applicationId}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {issue.applicantName}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {issue.category}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {issue.reportedDate}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                          statusStyles[issue.correctionStatus]
                        }`}
                      >
                        {issue.correctionStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedIssue(issue)}
                          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                        >
                          <FaEye />
                          Details
                        </button>

                        {issue.correctionStatus === "Resubmitted" && (
                          <Link
                            to={`/department-office/reverification/${issue.applicationId}`}
                            className="whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                          >
                            Re-verify
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No reported issues found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Issue Details Modal */}
      {selectedIssue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Issue Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedIssue.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIssue(null)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-500 hover:bg-gray-100"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-gray-500">
                    Application Number
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedIssue.applicationId}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Applicant Name
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedIssue.applicantName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Issue Category</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedIssue.category}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Reported Date</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedIssue.reportedDate}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-800">
                  Issue Description
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {selectedIssue.description}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Related Information / Document
                </p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedIssue.relatedDocument}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Responsible Officer
                </p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedIssue.responsibleOfficer}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Applicant Correction Status
                </p>
                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                    statusStyles[selectedIssue.correctionStatus]
                  }`}
                >
                  {selectedIssue.correctionStatus}
                </span>
              </div>

              {selectedIssue.correctionStatus === "Resubmitted" && (
                <Link
                  to={`/department-office/reverification/${selectedIssue.applicationId}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <FaRedo />
                  Open Re-verification
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <p className="text-xs leading-5 text-gray-400">
        Demo mode: Issue records are currently static sample data.
        Backend integration will provide persistent issue history,
        applicant correction tracking and department-level access control.
      </p>
    </div>
  );
};

export default ReportedIssues;
