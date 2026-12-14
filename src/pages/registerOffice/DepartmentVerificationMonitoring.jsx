
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaEye,
  FaClock,
  FaCheckCircle,
  FaExclamationCircle,
  FaRedo,
  FaFilter,
} from "react-icons/fa";

const initialApplications = [
  {
    id: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    circular: "Lecturer",
    department: "Computer Science and Engineering",
    forwardedDate: "2026-12-05",
    responsiblePerson: "Dr. Mahmud Hasan",
    status: "Awaiting Review",
    remarks: "",
    lastUpdated: "2026-12-05",
  },
  {
    id: "APP-2026-002",
    applicantName: "Nusrat Jahan",
    circular: "Administrative Officer",
    department: "Administration",
    forwardedDate: "2026-12-06",
    responsiblePerson: "Dr. Farhana Islam",
    status: "Approved",
    remarks: "All submitted documents are valid.",
    lastUpdated: "2026-12-08",
  },
  {
    id: "APP-2026-003",
    applicantName: "Sabbir Hossain",
    circular: "Lecturer",
    department: "Computer Science and Engineering",
    forwardedDate: "2026-12-07",
    responsiblePerson: "Dr. Mahmud Hasan",
    status: "Issue Reported",
    remarks: "Experience certificate requires correction.",
    lastUpdated: "2026-12-09",
  },
  {
    id: "APP-2026-004",
    applicantName: "Fatema Akter",
    circular: "Office Assistant",
    department: "Administration",
    forwardedDate: "2026-12-08",
    responsiblePerson: "Dr. Farhana Islam",
    status: "Resubmitted",
    remarks: "Applicant has submitted the corrected document.",
    lastUpdated: "2026-12-10",
  },
  {
    id: "APP-2026-005",
    applicantName: "Tanvir Hasan",
    circular: "Lecturer",
    department: "Mathematics",
    forwardedDate: "2026-12-08",
    responsiblePerson: "Dr. Arif Hossain",
    status: "Verification Completed",
    remarks: "Verification completed successfully.",
    lastUpdated: "2026-12-11",
  },
];

const DepartmentVerificationMonitoring = () => {
  const [applications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const departments = [
    ...new Set(applications.map((item) => item.department)),
  ];

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchMatch = [
        application.id,
        application.applicantName,
        application.circular,
        application.responsiblePerson,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || application.status === statusFilter;

      const departmentMatch =
        departmentFilter === "All" ||
        application.department === departmentFilter;

      return searchMatch && statusMatch && departmentMatch;
    });
  }, [applications, search, statusFilter, departmentFilter]);

  const countStatus = (status) =>
    applications.filter((item) => item.status === status).length;

  const getStatusStyle = (status) => {
    const styles = {
      "Awaiting Review": "bg-yellow-100 text-yellow-700",
      Approved: "bg-green-100 text-green-700",
      "Issue Reported": "bg-red-100 text-red-700",
      Resubmitted: "bg-blue-100 text-blue-700",
      "Verification Completed": "bg-purple-100 text-purple-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Department Verification Monitoring
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor application verification progress across departments.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Awaiting Review</p>
              <h2 className="mt-2 text-2xl font-bold text-yellow-600">
                {countStatus("Awaiting Review")}
              </h2>
            </div>
            <FaClock className="text-2xl text-yellow-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Approved</p>
              <h2 className="mt-2 text-2xl font-bold text-green-600">
                {countStatus("Approved")}
              </h2>
            </div>
            <FaCheckCircle className="text-2xl text-green-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Issues Reported</p>
              <h2 className="mt-2 text-2xl font-bold text-red-600">
                {countStatus("Issue Reported")}
              </h2>
            </div>
            <FaExclamationCircle className="text-2xl text-red-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Resubmitted</p>
              <h2 className="mt-2 text-2xl font-bold text-blue-600">
                {countStatus("Resubmitted")}
              </h2>
            </div>
            <FaRedo className="text-2xl text-blue-500" />
          </div>
        </div>
      </div>

      {/* Monitoring Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Verification Records
            </h2>
            <p className="text-sm text-gray-500">
              Track forwarded applications and their verification status.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search application..."
                className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-60"
              />
            </div>

            <div className="relative">
              <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border py-2 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-48"
              >
                <option value="All">All Status</option>
                <option value="Awaiting Review">Awaiting Review</option>
                <option value="Approved">Approved</option>
                <option value="Issue Reported">Issue Reported</option>
                <option value="Resubmitted">Resubmitted</option>
                <option value="Verification Completed">
                  Verification Completed
                </option>
              </select>
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500 sm:w-52"
            >
              <option value="All">All Departments</option>
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-275 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">Application ID</th>
                <th className="px-5 py-4 font-semibold">Applicant</th>
                <th className="px-5 py-4 font-semibold">Department</th>
                <th className="px-5 py-4 font-semibold">Forwarded Date</th>
                <th className="px-5 py-4 font-semibold">Responsible Person</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredApplications.map((application) => (
                <tr key={application.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-blue-700">
                    {application.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {application.applicantName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {application.circular}
                    </p>
                  </td>

                  <td className="px-5 py-4">{application.department}</td>
                  <td className="px-5 py-4">{application.forwardedDate}</td>
                  <td className="px-5 py-4">
                    {application.responsiblePerson}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        application.status
                      )}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => setSelectedApplication(application)}
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      title="View Details"
                    >
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No verification records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
              <h2 className="text-lg font-bold text-gray-800">
                Verification Details
              </h2>

              <button
                onClick={() => setSelectedApplication(null)}
                className="text-xl text-gray-500 hover:text-gray-800"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 p-6">
              {[
                ["Application ID", selectedApplication.id],
                ["Applicant Name", selectedApplication.applicantName],
                ["Circular", selectedApplication.circular],
                ["Department", selectedApplication.department],
                ["Forwarded Date", selectedApplication.forwardedDate],
                ["Responsible Person", selectedApplication.responsiblePerson],
                ["Current Status", selectedApplication.status],
                ["Last Updated", selectedApplication.lastUpdated],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:justify-between"
                >
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className="wrap-break-words text-sm font-medium text-gray-800 sm:text-right">
                    {value}
                  </span>
                </div>
              ))}

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Department Remarks
                </p>
                <p className="text-sm text-gray-600">
                  {selectedApplication.remarks || "No remarks provided yet."}
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 border-t bg-white p-5 text-right">
              <button
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg border px-5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepartmentVerificationMonitoring;
