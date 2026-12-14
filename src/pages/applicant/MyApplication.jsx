
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFileAlt,
  FaEye,
  FaSearch,
  FaBriefcase,
  FaCalendarAlt,
} from "react-icons/fa";

// Demonstration application data
const sampleApplications = [
  {
    id: "APP-2026-001",
    position: "Assistant Professor",
    department: "Department of Computer Science and Engineering",
    date: "10 Nov 2026",
    status: "Under Review",
  },
  {
    id: "APP-2026-002",
    position: "Lecturer",
    department: "Department of Mathematics",
    date: "05 Nov 2026",
    status: "Verified",
  },
  {
    id: "APP-2026-003",
    position: "Office Assistant",
    department: "Administrative Office",
    date: "01 Nov 2026",
    status: "Issue Reported",
  },
];

const MyApplications = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const statuses = [
    "All",
    "Submitted",
    "Forwarded",
    "Under Review",
    "Issue Reported",
    "Resubmitted",
    "Verified",
    "Rejected",
    "Shortlisted",
    "Selected",
    "Not Selected",
  ];

  const getStatusStyle = (status) => {
    const styles = {
      Submitted: "bg-blue-100 text-blue-700",
      Forwarded: "bg-indigo-100 text-indigo-700",
      "Under Review": "bg-amber-100 text-amber-700",
      "Issue Reported": "bg-red-100 text-red-700",
      Resubmitted: "bg-purple-100 text-purple-700",
      Verified: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Shortlisted: "bg-teal-100 text-teal-700",
      Selected: "bg-green-100 text-green-700",
      "Not Selected": "bg-slate-100 text-slate-700",
    };

    return styles[status] || "bg-slate-100 text-slate-700";
  };

  const filteredApplications = sampleApplications.filter((application) => {
    const matchesSearch =
      application.id.toLowerCase().includes(search.toLowerCase()) ||
      application.position.toLowerCase().includes(search.toLowerCase()) ||
      application.department.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-7">
          <p className="text-sm font-medium text-blue-700">
            Applicant Dashboard
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            My Applications
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View and track all your submitted recruitment applications.
          </p>
        </div>

        {/* Summary */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Total Applications</p>
              <FaFileAlt className="text-xl text-blue-600" />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-800">
              {sampleApplications.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Under Review</p>
              <FaBriefcase className="text-xl text-amber-600" />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-800">
              {
                sampleApplications.filter(
                  (app) => app.status === "Under Review"
                ).length
              }
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Verified</p>
              <FaFileAlt className="text-xl text-green-600" />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-800">
              {
                sampleApplications.filter(
                  (app) => app.status === "Verified"
                ).length
              }
            </h2>
          </div>
        </section>

        {/* Applications List */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <h2 className="font-bold text-slate-800">
              Application History
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              All your submitted job applications
            </p>

            {/* Search and Filter */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by application number, position..."
                  className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === "All" ? "All Statuses" : status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          {filteredApplications.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-212.5 text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Application Number</th>
                    <th className="px-5 py-4">Position</th>
                    <th className="px-5 py-4">Department</th>
                    <th className="px-5 py-4">Submission Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredApplications.map((application) => (
                    <tr
                      key={application.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-700">
                        {application.id}
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-700">
                        {application.position}
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {application.department}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                        {application.date}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(application.status)}`}
                        >
                          {application.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <Link
                          to={`/applicant/my-applications/${application.id}`}
                          className="inline-flex items-center gap-2 whitespace-nowrap font-semibold text-blue-700 hover:text-blue-900"
                        >
                          <FaEye />
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-5 py-14 text-center">
              <FaFileAlt className="mx-auto text-4xl text-slate-300" />

              <h3 className="mt-4 font-semibold text-slate-700">
                No Applications Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                No applications match your search or selected status.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setStatusFilter("All");
                }}
                className="mt-4 text-sm font-semibold text-blue-700 hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <FaCalendarAlt className="mt-0.5 shrink-0 text-blue-700" />

          <p className="text-xs leading-5 text-blue-800">
            This page currently displays demonstration application data.
            Actual application records and statuses will be retrieved from
            the backend after integration.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MyApplications;
