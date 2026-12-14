
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaEye,
  FaFilter,
  FaInbox,
  FaCalendarAlt,
} from "react-icons/fa";

const sampleApplications = [
  {
    id: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    circular: "Lecturer - CSE",
    submissionDate: "2026-12-02",
    status: "Pending Review",
    department: "Department of CSE",
  },
  {
    id: "APP-2026-002",
    applicantName: "Nusrat Jahan",
    circular: "Lecturer - CSE",
    submissionDate: "2026-12-03",
    status: "Issue Reported",
    department: "Department of CSE",
  },
  {
    id: "APP-2026-003",
    applicantName: "Sabbir Hossain",
    circular: "Lecturer - CSE",
    submissionDate: "2026-12-04",
    status: "Approved",
    department: "Department of CSE",
  },
  {
    id: "APP-2026-004",
    applicantName: "Fatema Akter",
    circular: "Lecturer - CSE",
    submissionDate: "2026-12-05",
    status: "Resubmitted",
    department: "Department of CSE",
  },
  {
    id: "APP-2026-005",
    applicantName: "Tanvir Hasan",
    circular: "Assistant Professor - CSE",
    submissionDate: "2026-12-06",
    status: "Pending Review",
    department: "Department of CSE",
  },
  {
    id: "APP-2026-006",
    applicantName: "Maliha Islam",
    circular: "Assistant Professor - CSE",
    submissionDate: "2026-12-07",
    status: "Approved",
    department: "Department of CSE",
  },
  {
    id: "APP-2026-007",
    applicantName: "Arif Hossain",
    circular: "Lecturer - CSE",
    submissionDate: "2026-12-08",
    status: "Pending Review",
    department: "Department of CSE",
  },
  {
    id: "APP-2026-008",
    applicantName: "Sumaiya Rahman",
    circular: "Assistant Professor - CSE",
    submissionDate: "2026-12-09",
    status: "Rejected",
    department: "Department of CSE",
  },
];

const statusStyles = {
  "Pending Review": "bg-amber-100 text-amber-700",
  "Issue Reported": "bg-red-100 text-red-700",
  Resubmitted: "bg-purple-100 text-purple-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-gray-100 text-gray-700",
};

const ForwardedApplications = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCircular, setSelectedCircular] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const circulars = [
    ...new Set(sampleApplications.map((app) => app.circular)),
  ];

  const filteredApplications = useMemo(() => {
    return sampleApplications.filter((app) => {
      const matchesSearch =
        app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicantName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCircular =
        selectedCircular === "All" ||
        app.circular === selectedCircular;

      const matchesStatus =
        selectedStatus === "All" ||
        app.status === selectedStatus;

      return matchesSearch && matchesCircular && matchesStatus;
    });
  }, [searchTerm, selectedCircular, selectedStatus]);

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Forwarded Applications
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review applications forwarded by the Register Office to your department.
          </p>
        </div>

        <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-2">
          <p className="text-xs font-medium text-blue-600">
            Assigned Department
          </p>
          <p className="mt-1 text-sm font-semibold text-blue-800">
            Department of CSE
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Applications</p>
            <FaInbox className="text-xl text-blue-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {sampleApplications.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Pending Review</p>
            <FaCalendarAlt className="text-xl text-amber-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-amber-600">
            {sampleApplications.filter(
              (app) => app.status === "Pending Review"
            ).length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Resubmitted</p>
            <FaFilter className="text-xl text-purple-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-purple-600">
            {sampleApplications.filter(
              (app) => app.status === "Resubmitted"
            ).length}
          </h2>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-4">
          <h2 className="font-semibold text-gray-800">
            Search and Filter Applications
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Search by application number or applicant name.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search application or applicant..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={selectedCircular}
            onChange={(e) => setSelectedCircular(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="All">All Circulars</option>
            {circulars.map((circular) => (
              <option key={circular} value={circular}>
                {circular}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="All">All Statuses</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Issue Reported">Issue Reported</option>
            <option value="Resubmitted">Resubmitted</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-800">
              Application List
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredApplications.length} application(s) found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-212.5 text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4 font-semibold">Application No.</th>
                <th className="px-5 py-4 font-semibold">Applicant</th>
                <th className="px-5 py-4 font-semibold">Circular / Position</th>
                <th className="px-5 py-4 font-semibold">Submission Date</th>
                <th className="px-5 py-4 font-semibold">Current Status</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredApplications.length > 0 ? (
                filteredApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-blue-700">
                      {app.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="whitespace-nowrap text-sm font-medium text-gray-800">
                        {app.applicantName}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {app.department}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {app.circular}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                      {app.submissionDate}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                          statusStyles[app.status]
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <Link
                        to={`/department-office/application-review/${app.id}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                      >
                        <FaEye />
                        Review
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center"
                  >
                    <FaInbox className="mx-auto mb-3 text-3xl text-gray-300" />
                    <p className="font-medium text-gray-600">
                      No applications found
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filter criteria.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-xs leading-5 text-amber-800">
          <strong>Demo Data:</strong> These applications are sample records
          for UI development. In the backend, the application list must be
          restricted to the authenticated user's assigned department.
        </p>
      </div>
    </div>
  );
};

export default ForwardedApplications;
