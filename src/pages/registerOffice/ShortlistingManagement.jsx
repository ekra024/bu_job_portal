
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaUsers,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaEye,
  FaFilter,
  FaUserCheck,
} from "react-icons/fa";

const initialApplications = [
  {
    id: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    email: "rahim@example.com",
    circular: "Lecturer",
    department: "Computer Science and Engineering",
    verificationStatus: "Verification Completed",
    selectionType: "Written Examination",
    shortlistStatus: "Pending",
    remarks: "",
    shortlistDate: "",
    responsiblePerson: "",
  },
  {
    id: "APP-2026-002",
    applicantName: "Nusrat Jahan",
    email: "nusrat@example.com",
    circular: "Administrative Officer",
    department: "Administration",
    verificationStatus: "Verification Completed",
    selectionType: "Interview",
    shortlistStatus: "Shortlisted",
    remarks: "Eligible for interview.",
    shortlistDate: "2026-12-10",
    responsiblePerson: "Register Office",
  },
  {
    id: "APP-2026-003",
    applicantName: "Sabbir Hossain",
    email: "sabbir@example.com",
    circular: "Lecturer",
    department: "Computer Science and Engineering",
    verificationStatus: "Issue Reported",
    selectionType: "Written Examination",
    shortlistStatus: "Pending",
    remarks: "",
    shortlistDate: "",
    responsiblePerson: "",
  },
  {
    id: "APP-2026-004",
    applicantName: "Fatema Akter",
    email: "fatema@example.com",
    circular: "Office Assistant",
    department: "Administration",
    verificationStatus: "Verification Completed",
    selectionType: "Interview",
    shortlistStatus: "Not Shortlisted",
    remarks: "Does not meet the current selection criteria.",
    shortlistDate: "2026-12-09",
    responsiblePerson: "Register Office",
  },
  {
    id: "APP-2026-005",
    applicantName: "Tanvir Hasan",
    email: "tanvir@example.com",
    circular: "Lecturer",
    department: "Mathematics",
    verificationStatus: "Awaiting Review",
    selectionType: "Written Examination",
    shortlistStatus: "Pending",
    remarks: "",
    shortlistDate: "",
    responsiblePerson: "",
  },
];

const ShortlistingManagement = () => {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [selectionType, setSelectionType] = useState("Written Examination");
  const [remarks, setRemarks] = useState("");

  const departments = [
    ...new Set(applications.map((item) => item.department)),
  ];

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchMatch = [
        application.id,
        application.applicantName,
        application.email,
        application.circular,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" ||
        application.shortlistStatus === statusFilter;

      const departmentMatch =
        departmentFilter === "All" ||
        application.department === departmentFilter;

      return searchMatch && statusMatch && departmentMatch;
    });
  }, [applications, search, statusFilter, departmentFilter]);

  const shortlistedCount = applications.filter(
    (item) => item.shortlistStatus === "Shortlisted"
  ).length;

  const pendingCount = applications.filter(
    (item) => item.shortlistStatus === "Pending"
  ).length;

  const notShortlistedCount = applications.filter(
    (item) => item.shortlistStatus === "Not Shortlisted"
  ).length;

  const eligibleCount = applications.filter(
    (item) =>
      item.verificationStatus === "Verification Completed" &&
      item.shortlistStatus === "Pending"
  ).length;

  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      Shortlisted: "bg-green-100 text-green-700",
      "Not Shortlisted": "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  const openShortlistModal = (application) => {
    if (application.verificationStatus !== "Verification Completed") {
      return;
    }

    setSelectedApplication(application);
    setSelectionType(application.selectionType);
    setRemarks(application.remarks || "");
  };

  const updateShortlist = (status) => {
    if (!selectedApplication) return;

    const today = new Date().toISOString().split("T")[0];

    setApplications((previous) =>
      previous.map((application) =>
        application.id === selectedApplication.id
          ? {
              ...application,
              shortlistStatus: status,
              selectionType,
              remarks: remarks.trim(),
              shortlistDate: today,
              responsiblePerson: "Register Office",
            }
          : application
      )
    );

    setSelectedApplication(null);
    setRemarks("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Shortlisting Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage eligible applicants for examinations and interviews.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Shortlisted</p>
              <h2 className="mt-2 text-2xl font-bold text-green-600">
                {shortlistedCount}
              </h2>
            </div>
            <FaCheckCircle className="text-2xl text-green-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Decisions</p>
              <h2 className="mt-2 text-2xl font-bold text-yellow-600">
                {pendingCount}
              </h2>
            </div>
            <FaClock className="text-2xl text-yellow-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Not Shortlisted</p>
              <h2 className="mt-2 text-2xl font-bold text-red-600">
                {notShortlistedCount}
              </h2>
            </div>
            <FaTimesCircle className="text-2xl text-red-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Eligible for Decision</p>
              <h2 className="mt-2 text-2xl font-bold text-blue-600">
                {eligibleCount}
              </h2>
            </div>
            <FaUserCheck className="text-2xl text-blue-500" />
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Applicant Selection Records
            </h2>
            <p className="text-sm text-gray-500">
              Only applications with completed verification can be shortlisted.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search applicant..."
                className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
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
                <option value="Pending">Pending</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Not Shortlisted">Not Shortlisted</option>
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
          <table className="w-full min-w-287.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">Application ID</th>
                <th className="px-5 py-4 font-semibold">Applicant</th>
                <th className="px-5 py-4 font-semibold">Department</th>
                <th className="px-5 py-4 font-semibold">Verification</th>
                <th className="px-5 py-4 font-semibold">Selection Type</th>
                <th className="px-5 py-4 font-semibold">Shortlist Status</th>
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
                      {application.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">{application.department}</td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                      {application.verificationStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4">{application.selectionType}</td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        application.shortlistStatus
                      )}`}
                    >
                      {application.shortlistStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => setSelectedApplication(application)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                        title="View Details"
                      >
                        <FaEye />
                      </button>

                      {application.verificationStatus ===
                        "Verification Completed" &&
                        application.shortlistStatus === "Pending" && (
                          <button
                            onClick={() => openShortlistModal(application)}
                            className="rounded-lg bg-green-50 p-2 text-green-600 hover:bg-green-100"
                            title="Make Selection Decision"
                          >
                            <FaUsers />
                          </button>
                        )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No applicant records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shortlisting Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
              <h2 className="text-lg font-bold text-gray-800">
                {selectedApplication.shortlistStatus === "Pending"
                  ? "Shortlisting Decision"
                  : "Application Details"}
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
                ["Email", selectedApplication.email],
                ["Circular", selectedApplication.circular],
                ["Department", selectedApplication.department],
                ["Verification Status", selectedApplication.verificationStatus],
                ["Current Shortlist Status", selectedApplication.shortlistStatus],
                ["Shortlist Date", selectedApplication.shortlistDate || "Not decided"],
                ["Responsible Person", selectedApplication.responsiblePerson || "Not assigned"],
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

              {selectedApplication.verificationStatus !==
                "Verification Completed" && (
                <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700">
                  Department verification is not completed. This application
                  cannot be shortlisted yet.
                </div>
              )}

              {selectedApplication.shortlistStatus === "Pending" &&
                selectedApplication.verificationStatus ===
                  "Verification Completed" && (
                  <>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Selection Type
                      </label>
                      <select
                        value={selectionType}
                        onChange={(e) => setSelectionType(e.target.value)}
                        className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500"
                      >
                        <option value="Written Examination">
                          Written Examination
                        </option>
                        <option value="Interview">Interview</option>
                        <option value="Practical Examination">
                          Practical Examination
                        </option>
                        <option value="Written Examination and Interview">
                          Written Examination and Interview
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Remarks
                      </label>
                      <textarea
                        rows="3"
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        placeholder="Add selection remarks..."
                        className="w-full rounded-lg border p-3 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                  </>
                )}

              {selectedApplication.remarks &&
                selectedApplication.shortlistStatus !== "Pending" && (
                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="mb-2 text-sm font-semibold text-gray-700">
                      Selection Remarks
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedApplication.remarks}
                    </p>
                  </div>
                )}
            </div>

            <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t bg-white p-5 sm:flex-row sm:justify-end">
              <button
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg border px-5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>

              {selectedApplication.shortlistStatus === "Pending" &&
                selectedApplication.verificationStatus ===
                  "Verification Completed" && (
                  <>
                    <button
                      onClick={() => updateShortlist("Not Shortlisted")}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Not Shortlisted
                    </button>

                    <button
                      onClick={() => updateShortlist("Shortlisted")}
                      className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                    >
                      Shortlist Applicant
                    </button>
                  </>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShortlistingManagement;
