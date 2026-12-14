
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
 
  FaClock,
  FaCheckCircle,
  FaRedo,
  FaEye,
  FaFilter,
  FaExclamationTriangle,
} from "react-icons/fa";

const sampleResubmittedApplications = [
  {
    id: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    circular: "Lecturer - Department of CSE",
    department: "Department of CSE",
    originalSubmissionDate: "05 Dec 2026",
    resubmissionDate: "12 Dec 2026",
    previousIssue: "Invalid Bachelor's certificate",
    issueCategory: "Invalid Document",
    status: "Awaiting Re-verification",
  },
  {
    id: "APP-2026-008",
    applicantName: "Sadia Islam",
    circular: "Lecturer - Department of CSE",
    department: "Department of CSE",
    originalSubmissionDate: "06 Dec 2026",
    resubmissionDate: "13 Dec 2026",
    previousIssue: "Missing professional experience information",
    issueCategory: "Missing Information",
    status: "Awaiting Re-verification",
  },
];

const statusStyles = {
  "Awaiting Re-verification": "bg-amber-100 text-amber-700",
  "Verified After Correction": "bg-green-100 text-green-700",
  "Additional Issue Reported": "bg-red-100 text-red-700",
};

const ResubmittedApplications = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [circularFilter, setCircularFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications = useMemo(() => {
    return sampleResubmittedApplications.filter((application) => {
      const searchMatch =
        application.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        application.applicantName
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const circularMatch =
        circularFilter === "All" ||
        application.circular === circularFilter;

      const statusMatch =
        statusFilter === "All" ||
        application.status === statusFilter;

      return searchMatch && circularMatch && statusMatch;
    });
  }, [searchTerm, circularFilter, statusFilter]);

  const totalResubmitted = sampleResubmittedApplications.length;

  const awaitingReview = sampleResubmittedApplications.filter(
    (application) =>
      application.status === "Awaiting Re-verification"
  ).length;

  const verified = sampleResubmittedApplications.filter(
    (application) =>
      application.status === "Verified After Correction"
  ).length;

  const additionalIssues = sampleResubmittedApplications.filter(
    (application) =>
      application.status === "Additional Issue Reported"
  ).length;

  const summaryCards = [
    {
      label: "Total Resubmitted",
      value: totalResubmitted,
      icon: FaRedo,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Awaiting Re-verification",
      value: awaitingReview,
      icon: FaClock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Verified After Correction",
      value: verified,
      icon: FaCheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Additional Issues",
      value: additionalIssues,
      icon: FaExclamationTriangle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Resubmitted Applications
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review applications corrected and resubmitted by applicants.
        </p>
      </div>

      {/* Department Notice */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <p className="text-sm leading-6 text-blue-800">
          <span className="font-semibold">Assigned Department:</span>{" "}
          Department of CSE. Only applications forwarded to your
          department should be accessible.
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
                  <p className="text-sm text-gray-500">{card.label}</p>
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

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <FaFilter className="text-gray-500" />
          <h2 className="font-semibold text-gray-800">
            Search and Filter
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search application ID or applicant"
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={circularFilter}
            onChange={(e) => setCircularFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Recruitment Circulars</option>
            <option value="Lecturer - Department of CSE">
              Lecturer - Department of CSE
            </option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Awaiting Re-verification">
              Awaiting Re-verification
            </option>
            <option value="Verified After Correction">
              Verified After Correction
            </option>
            <option value="Additional Issue Reported">
              Additional Issue Reported
            </option>
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-gray-800">
            Resubmitted Application Records
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            {filteredApplications.length} application(s) found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-275 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">
                  Application No.
                </th>
                <th className="px-5 py-4 font-semibold">Applicant</th>
                <th className="px-5 py-4 font-semibold">Circular</th>
                <th className="px-5 py-4 font-semibold">
                  Resubmission Date
                </th>
                <th className="px-5 py-4 font-semibold">
                  Previous Issue
                </th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredApplications.length > 0 ? (
                filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 font-semibold text-blue-700">
                      {application.id}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {application.applicantName}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {application.circular}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {application.resubmissionDate}
                    </td>

                    <td className="max-w-50 px-5 py-4 text-gray-600">
                      {application.previousIssue}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                          statusStyles[application.status]
                        }`}
                      >
                        {application.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedApplication(application)
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                        >
                          <FaEye />
                          Details
                        </button>

                        {application.status ===
                          "Awaiting Re-verification" && (
                          <Link
                            to={`/department-office/reverification/${application.id}`}
                            className="whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                          >
                            Review Correction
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
                    No resubmitted applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Resubmission Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedApplication.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-500 hover:bg-gray-100"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-gray-500">Applicant</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.applicantName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Application Number
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.id}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Circular</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.circular}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Original Submission
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.originalSubmissionDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Resubmission Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.resubmissionDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Issue Category</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.issueCategory}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-amber-50 p-4">
                <div className="flex items-center gap-2">
                  <FaExclamationTriangle className="text-amber-600" />
                  <p className="text-sm font-semibold text-gray-800">
                    Previously Reported Issue
                  </p>
                </div>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {selectedApplication.previousIssue}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Current Status
                </p>
                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                    statusStyles[selectedApplication.status]
                  }`}
                >
                  {selectedApplication.status}
                </span>
              </div>

              {selectedApplication.status ===
                "Awaiting Re-verification" && (
                <Link
                  to={`/department-office/reverification/${selectedApplication.id}`}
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
        Demo mode: These are sample records. Actual resubmission
        records, updated documents, status changes and department
        access restrictions will be managed through backend APIs.
      </p>
    </div>
  );
};

export default ResubmittedApplications;
