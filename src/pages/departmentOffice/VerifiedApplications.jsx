
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaFilter,
  FaEye,
  FaCheckCircle,
  FaTimesCircle,
  FaFileAlt,
  FaClock,
  FaUser,
} from "react-icons/fa";

const sampleVerifiedApplications = [
  {
    id: "APP-2026-002",
    applicantName: "Sabbir Hossain",
    circular: "Lecturer - Department of CSE",
    submissionDate: "04 Dec 2026",
    decisionDate: "10 Dec 2026",
    decision: "Verified",
    decisionType: "Initial Verification",
    officer: "Department Office User",
    remarks:
      "All submitted information and supporting documents have been reviewed and found acceptable.",
  },
  {
    id: "APP-2026-003",
    applicantName: "Maliha Rahman",
    circular: "Lecturer - Department of CSE",
    submissionDate: "05 Dec 2026",
    decisionDate: "11 Dec 2026",
    decision: "Verified After Correction",
    decisionType: "Re-verification",
    officer: "Department Office User",
    remarks:
      "The applicant corrected the previously reported document issue. The updated document has been reviewed and accepted.",
  },
  {
    id: "APP-2026-005",
    applicantName: "Arif Mahmud",
    circular: "Lecturer - Department of CSE",
    submissionDate: "06 Dec 2026",
    decisionDate: "12 Dec 2026",
    decision: "Rejected",
    decisionType: "Initial Verification",
    officer: "Department Office User",
    remarks:
      "The submitted qualification does not satisfy the relevant recruitment circular requirements.",
  },
];

const decisionStyles = {
  Verified: "bg-green-100 text-green-700",
  "Verified After Correction": "bg-blue-100 text-blue-700",
  Rejected: "bg-red-100 text-red-700",
};

const VerifiedApplications = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [decisionFilter, setDecisionFilter] = useState("All");
  const [circularFilter, setCircularFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications = useMemo(() => {
    return sampleVerifiedApplications.filter((application) => {
      const searchMatch =
        application.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        application.applicantName
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const decisionMatch =
        decisionFilter === "All" ||
        application.decision === decisionFilter;

      const circularMatch =
        circularFilter === "All" ||
        application.circular === circularFilter;

      return searchMatch && decisionMatch && circularMatch;
    });
  }, [searchTerm, decisionFilter, circularFilter]);

  const verifiedCount = sampleVerifiedApplications.filter(
    (application) => application.decision === "Verified"
  ).length;

  const correctedCount = sampleVerifiedApplications.filter(
    (application) =>
      application.decision === "Verified After Correction"
  ).length;

  const rejectedCount = sampleVerifiedApplications.filter(
    (application) => application.decision === "Rejected"
  ).length;

  const summaryCards = [
    {
      label: "Total Reviewed",
      value: sampleVerifiedApplications.length,
      icon: FaFileAlt,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Verified",
      value: verifiedCount,
      icon: FaCheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Verified After Correction",
      value: correctedCount,
      icon: FaClock,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Rejected",
      value: rejectedCount,
      icon: FaTimesCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Verified / Reviewed Applications
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View applications reviewed by your department and their
          recorded verification decisions.
        </p>
      </div>

      {/* Department Notice */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <p className="text-sm leading-6 text-blue-800">
          <span className="font-semibold">Assigned Department:</span>{" "}
          Department of CSE. Only department-specific reviewed
          applications are displayed.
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

      {/* Search and Filters */}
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
            value={decisionFilter}
            onChange={(e) => setDecisionFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Decisions</option>
            <option value="Verified">Verified</option>
            <option value="Verified After Correction">
              Verified After Correction
            </option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-gray-800">
            Reviewed Application Records
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            {filteredApplications.length} record(s) found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-262.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">
                  Application No.
                </th>
                <th className="px-5 py-4 font-semibold">Applicant</th>
                <th className="px-5 py-4 font-semibold">Circular</th>
                <th className="px-5 py-4 font-semibold">
                  Decision Type
                </th>
                <th className="px-5 py-4 font-semibold">
                  Decision Date
                </th>
                <th className="px-5 py-4 font-semibold">Decision</th>
                <th className="px-5 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredApplications.length > 0 ? (
                filteredApplications.map((application) => (
                  <tr key={application.id} className="hover:bg-gray-50">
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
                      {application.decisionType}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {application.decisionDate}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                          decisionStyles[application.decision]
                        }`}
                      >
                        {application.decision}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedApplication(application)
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                      >
                        <FaEye />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No reviewed applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Decision Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Verification Decision Details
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

            <div className="space-y-5 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-gray-500">Applicant Name</p>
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
                    Original Submission Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.submissionDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Decision Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.decisionDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Decision Type
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedApplication.decisionType}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500">Final Decision</p>
                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                    decisionStyles[selectedApplication.decision]
                  }`}
                >
                  {selectedApplication.decision}
                </span>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-800">
                  Decision Remarks
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {selectedApplication.remarks}
                </p>
              </div>

              <div className="flex items-center gap-2 border-t border-gray-100 pt-4">
                <FaUser className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">
                    Responsible Officer
                  </p>
                  <p className="text-sm font-semibold text-gray-800">
                    {selectedApplication.officer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs leading-5 text-gray-400">
        Demo mode: These are sample reviewed application records.
        Actual verification decisions, rejection reasons and
        responsible officer information will be retrieved from the
        backend. Department users will have read-only access to
        previously recorded decisions.
      </p>
    </div>
  );
};

export default VerifiedApplications;
