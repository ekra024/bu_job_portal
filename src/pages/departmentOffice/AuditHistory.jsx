
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaHistory,
  FaEye,
  FaCheckCircle,
  FaExclamationCircle,
  FaFileAlt,
 
  FaClock,
  FaFilter,
  FaLock,
} from "react-icons/fa";

const auditRecords = [
  {
    id: 1,
    applicationId: "APP-2026-001",
    applicant: "Rahim Ahmed",
    action: "Application Forwarded",
    category: "Forwarding",
    description:
      "Application forwarded by Register Office to the Department of CSE.",
    performedBy: "Register Office",
    date: "2026-12-10",
    time: "10:30 AM",
    status: "Completed",
  },
  {
    id: 2,
    applicationId: "APP-2026-001",
    applicant: "Rahim Ahmed",
    action: "Application Reviewed",
    category: "Review",
    description:
      "Department officer reviewed the submitted academic documents.",
    performedBy: "Dr. Hasan",
    date: "2026-12-10",
    time: "02:15 PM",
    status: "Completed",
  },
  {
    id: 3,
    applicationId: "APP-2026-001",
    applicant: "Rahim Ahmed",
    action: "Issue Reported",
    category: "Issue",
    description:
      "A clarification was requested regarding the uploaded experience certificate.",
    performedBy: "Dr. Hasan",
    date: "2026-12-11",
    time: "11:00 AM",
    status: "Completed",
  },
  {
    id: 4,
    applicationId: "APP-2026-001",
    applicant: "Rahim Ahmed",
    action: "Application Resubmitted",
    category: "Resubmission",
    description:
      "Applicant submitted the corrected experience certificate.",
    performedBy: "Rahim Ahmed",
    date: "2026-12-12",
    time: "09:45 AM",
    status: "Completed",
  },
  {
    id: 5,
    applicationId: "APP-2026-002",
    applicant: "Nusrat Jahan",
    action: "Application Verified",
    category: "Verification",
    description:
      "Department completed the verification of the submitted application.",
    performedBy: "Dr. Hasan",
    date: "2026-12-12",
    time: "12:20 PM",
    status: "Completed",
  },
  {
    id: 6,
    applicationId: "APP-2026-001",
    applicant: "Rahim Ahmed",
    action: "Re-verification Started",
    category: "Review",
    description:
      "Department started reviewing the applicant's corrected information.",
    performedBy: "Dr. Hasan",
    date: "2026-12-13",
    time: "10:15 AM",
    status: "In Progress",
  },
];

const categoryStyles = {
  Forwarding: "bg-blue-100 text-blue-700",
  Review: "bg-indigo-100 text-indigo-700",
  Issue: "bg-red-100 text-red-700",
  Resubmission: "bg-amber-100 text-amber-700",
  Verification: "bg-green-100 text-green-700",
};

const AuditHistory = () => {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const filteredRecords = useMemo(() => {
    return auditRecords.filter((record) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        record.applicationId.toLowerCase().includes(searchText) ||
        record.applicant.toLowerCase().includes(searchText) ||
        record.action.toLowerCase().includes(searchText) ||
        record.performedBy.toLowerCase().includes(searchText);

      const matchesCategory =
        categoryFilter === "All" ||
        record.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [search, categoryFilter]);

  const getActionIcon = (category) => {
    switch (category) {
      case "Forwarding":
        return <FaFileAlt />;
      case "Review":
        return <FaEye />;
      case "Issue":
        return <FaExclamationCircle />;
      case "Resubmission":
        return <FaHistory />;
      case "Verification":
        return <FaCheckCircle />;
      default:
        return <FaClock />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Audit History
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View the chronological history of departmental application activities.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
          <FaLock />
          Read Only Records
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Activities</p>
            <FaHistory className="text-xl text-blue-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {auditRecords.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Applications Involved</p>
            <FaFileAlt className="text-xl text-indigo-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {new Set(auditRecords.map((item) => item.applicationId)).size}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Completed Activities</p>
            <FaCheckCircle className="text-xl text-green-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {auditRecords.filter((item) => item.status === "Completed").length}
          </h2>
        </div>
      </div>

      {/* Read-only notice */}
      <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <FaLock className="mt-1 shrink-0 text-blue-600" />
        <div>
          <h3 className="font-semibold text-blue-800">
            Audit Records Protection
          </h3>
          <p className="mt-1 text-sm text-blue-700">
            Audit records are displayed for monitoring and accountability.
            Department Office users cannot modify or delete historical records.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search application, applicant or activity..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="relative">
            <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Activity Types</option>
              <option value="Forwarding">Forwarding</option>
              <option value="Review">Review</option>
              <option value="Issue">Issue Reported</option>
              <option value="Resubmission">Resubmission</option>
              <option value="Verification">Verification</option>
            </select>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Activity Timeline
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {filteredRecords.length} activity records found
          </p>
        </div>

        {filteredRecords.length > 0 ? (
          <div className="space-y-0">
            {filteredRecords.map((record, index) => (
              <div key={record.id} className="relative flex gap-4 pb-7">
                {index !== filteredRecords.length - 1 && (
                  <div className="absolute left-4.25 top-9 h-full w-px bg-gray-200" />
                )}

                <div
                  className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    categoryStyles[record.category] ||
                    "bg-gray-100 text-gray-600"
                  }`}
                >
                  {getActionIcon(record.category)}
                </div>

                <div className="min-w-0 flex-1 rounded-lg border border-gray-200 p-4 transition hover:border-blue-200">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-gray-800">
                          {record.action}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            categoryStyles[record.category]
                          }`}
                        >
                          {record.category}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {record.description}
                      </p>
                    </div>

                    <span
                      className={`w-fit shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                        record.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {record.status}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 border-t border-gray-100 pt-3 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      <span>
                        <strong className="text-gray-700">Application:</strong>{" "}
                        {record.applicationId}
                      </span>
                      <span>
                        <strong className="text-gray-700">Applicant:</strong>{" "}
                        {record.applicant}
                      </span>
                      <span>
                        <strong className="text-gray-700">By:</strong>{" "}
                        {record.performedBy}
                      </span>
                    </div>

                    <div className="shrink-0">
                      {record.date} · {record.time}
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedRecord(record)}
                    className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    View Activity Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <FaHistory className="mx-auto text-4xl text-gray-300" />
            <h3 className="mt-3 font-semibold text-gray-700">
              No Audit Records Found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or activity filter.
            </p>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-5 shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Activity Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedRecord.action}
                </p>
              </div>

              <button
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg px-3 py-1 text-xl text-gray-500 hover:bg-gray-100"
                aria-label="Close details"
              >
                &times;
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {[
                ["Application ID", selectedRecord.applicationId],
                ["Applicant", selectedRecord.applicant],
                ["Activity", selectedRecord.action],
                ["Category", selectedRecord.category],
                ["Description", selectedRecord.description],
                ["Performed By", selectedRecord.performedBy],
                ["Date", selectedRecord.date],
                ["Time", selectedRecord.time],
                ["Status", selectedRecord.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-1 gap-1 border-b border-gray-100 pb-3 sm:grid-cols-3"
                >
                  <p className="text-sm font-medium text-gray-500">{label}</p>
                  <p className="text-sm text-gray-800 sm:col-span-2">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedRecord(null)}
              className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Demo Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        <strong>Demo Notice:</strong> These audit records are sample data.
        In the backend, audit events must be generated automatically and stored
        securely. Department Office users must not be allowed to modify or
        delete existing audit records.
      </div>
    </div>
  );
};

export default AuditHistory;
