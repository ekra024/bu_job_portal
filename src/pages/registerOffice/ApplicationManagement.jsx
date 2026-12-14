
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaEye,
  FaFileAlt,
  FaUsers,
  FaClock,
  FaCheckCircle,
  FaTimes,
  FaDownload,
} from "react-icons/fa";

// Demo application data
const initialApplications = [
  {
    id: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    email: "rahim@example.com",
    phone: "01700000001",
    circular: "Lecturer Recruitment",
    designation: "Lecturer",
    department: "Department of CSE",
    submissionDate: "2026-11-20",
    paymentStatus: "Paid",
    applicationStatus: "Forwarded",
    education: "B.Sc. in Computer Science and Engineering",
    experience: "2 Years",
    documents: [
      { name: "Academic Certificate.pdf", url: "#" },
      { name: "CV.pdf", url: "#" },
    ],
  },
  {
    id: "APP-2026-002",
    applicantName: "Nusrat Jahan",
    email: "nusrat@example.com",
    phone: "01700000002",
    circular: "Lecturer Recruitment",
    designation: "Lecturer",
    department: "Department of CSE",
    submissionDate: "2026-11-22",
    paymentStatus: "Paid",
    applicationStatus: "Under Review",
    education: "M.Sc. in Computer Science",
    experience: "1 Year",
    documents: [
      { name: "Academic Certificate.pdf", url: "#" },
      { name: "CV.pdf", url: "#" },
    ],
  },
  {
    id: "APP-2026-003",
    applicantName: "Karim Uddin",
    email: "karim@example.com",
    phone: "01700000003",
    circular: "Administrative Officer Recruitment",
    designation: "Administrative Officer",
    department: "Administration",
    submissionDate: "2026-11-25",
    paymentStatus: "Pending",
    applicationStatus: "Submitted",
    education: "M.B.A.",
    experience: "3 Years",
    documents: [
      { name: "Academic Certificate.pdf", url: "#" },
    ],
  },
  {
    id: "APP-2026-004",
    applicantName: "Sadia Akter",
    email: "sadia@example.com",
    phone: "01700000004",
    circular: "Lecturer Recruitment",
    designation: "Lecturer",
    department: "Department of Mathematics",
    submissionDate: "2026-11-27",
    paymentStatus: "Paid",
    applicationStatus: "Approved",
    education: "M.Sc. in Mathematics",
    experience: "2 Years",
    documents: [
      { name: "Academic Certificate.pdf", url: "#" },
      { name: "CV.pdf", url: "#" },
    ],
  },
];

const ApplicationManagement = () => {
  const [applications] = useState(initialApplications);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch = [
        application.id,
        application.applicantName,
        application.circular,
        application.designation,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search);

      const matchesDepartment =
        departmentFilter === "All" ||
        application.department === departmentFilter;

      const matchesPayment =
        paymentFilter === "All" ||
        application.paymentStatus === paymentFilter;

      const matchesStatus =
        statusFilter === "All" ||
        application.applicationStatus === statusFilter;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesPayment &&
        matchesStatus
      );
    });
  }, [
    applications,
    searchTerm,
    departmentFilter,
    paymentFilter,
    statusFilter,
  ]);

  const totalApplications = applications.length;

  const forwardedCount = applications.filter(
    (item) => item.applicationStatus === "Forwarded"
  ).length;

  const underReviewCount = applications.filter(
    (item) => item.applicationStatus === "Under Review"
  ).length;

  const approvedCount = applications.filter(
    (item) => item.applicationStatus === "Approved"
  ).length;

  const departments = [
    ...new Set(applications.map((item) => item.department)),
  ];

  const getStatusStyle = (status) => {
    const styles = {
      Submitted: "bg-blue-100 text-blue-700",
      Forwarded: "bg-purple-100 text-purple-700",
      "Under Review": "bg-amber-100 text-amber-700",
      Approved: "bg-green-100 text-green-700",
      "Issue Reported": "bg-red-100 text-red-700",
      Completed: "bg-emerald-100 text-emerald-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  const getPaymentStyle = (status) => {
    return status === "Paid"
      ? "bg-green-100 text-green-700"
      : "bg-amber-100 text-amber-700";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Application Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Receive, view and monitor submitted recruitment applications.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Applications",
            value: totalApplications,
            icon: <FaUsers />,
            color: "bg-blue-100 text-blue-700",
          },
          {
            title: "Forwarded",
            value: forwardedCount,
            icon: <FaFileAlt />,
            color: "bg-purple-100 text-purple-700",
          },
          {
            title: "Under Review",
            value: underReviewCount,
            icon: <FaClock />,
            color: "bg-amber-100 text-amber-700",
          },
          {
            title: "Approved",
            value: approvedCount,
            icon: <FaCheckCircle />,
            color: "bg-green-100 text-green-700",
          },
        ].map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-800">
                  {stat.value}
                </h2>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${stat.color}`}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative xl:col-span-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search application or applicant..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          >
            <option value="All">All Departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          >
            <option value="All">All Payment Status</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          >
            <option value="All">All Application Status</option>
            <option value="Submitted">Submitted</option>
            <option value="Forwarded">Forwarded</option>
            <option value="Under Review">Under Review</option>
            <option value="Approved">Approved</option>
            <option value="Issue Reported">Issue Reported</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Application Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-800">
            Received Applications
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredApplications.length} of {totalApplications} applications
          </p>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FaFileAlt className="mx-auto text-4xl text-gray-300" />
            <h3 className="mt-4 font-semibold text-gray-700">
              No applications found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-262.5 text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Application ID</th>
                  <th className="px-5 py-4">Applicant</th>
                  <th className="px-5 py-4">Circular / Department</th>
                  <th className="px-5 py-4">Submission Date</th>
                  <th className="px-5 py-4">Payment</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 font-semibold text-blue-700">
                      {application.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {application.applicantName}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {application.email}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {application.circular}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {application.department}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {application.submissionDate}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getPaymentStyle(
                          application.paymentStatus
                        )}`}
                      >
                        {application.paymentStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          application.applicationStatus
                        )}`}
                      >
                        {application.applicationStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() =>
                          setSelectedApplication(application)
                        }
                        title="View application details"
                        className="rounded-lg bg-blue-50 p-2.5 text-blue-700 transition hover:bg-blue-100"
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Application Details
                </h2>
                <p className="mt-1 text-xs text-blue-700">
                  {selectedApplication.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* Applicant Information */}
              <section>
                <h3 className="mb-4 border-b pb-2 font-semibold text-gray-800">
                  Applicant Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-gray-500">Full Name</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.applicantName}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Education</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.education}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Experience</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.experience}
                    </p>
                  </div>
                </div>
              </section>

              {/* Recruitment Information */}
              <section>
                <h3 className="mb-4 border-b pb-2 font-semibold text-gray-800">
                  Recruitment Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-gray-500">Circular</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.circular}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Designation</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.designation}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Department</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.department}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Submission Date</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {selectedApplication.submissionDate}
                    </p>
                  </div>
                </div>
              </section>

              {/* Status Information */}
              <section>
                <h3 className="mb-4 border-b pb-2 font-semibold text-gray-800">
                  Application Status
                </h3>

                <div className="flex flex-wrap gap-3">
                  <span
                    className={`rounded-full px-3 py-2 text-xs font-semibold ${getStatusStyle(
                      selectedApplication.applicationStatus
                    )}`}
                  >
                    {selectedApplication.applicationStatus}
                  </span>

                  <span
                    className={`rounded-full px-3 py-2 text-xs font-semibold ${getPaymentStyle(
                      selectedApplication.paymentStatus
                    )}`}
                  >
                    Payment: {selectedApplication.paymentStatus}
                  </span>
                </div>
              </section>

              {/* Documents */}
              <section>
                <h3 className="mb-4 border-b pb-2 font-semibold text-gray-800">
                  Submitted Documents
                </h3>

                <div className="space-y-2">
                  {selectedApplication.documents.map((document, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-lg border border-gray-200 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <FaFileAlt className="text-blue-600" />
                        <span className="text-sm text-gray-700">
                          {document.name}
                        </span>
                      </div>

                      <a
                        href={document.url}
                        onClick={(e) => {
                          if (document.url === "#") e.preventDefault();
                        }}
                        className="flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900"
                      >
                        <FaDownload />
                        View
                      </a>
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex justify-end border-t pt-4">
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500">
        Demo mode: application records and documents are sample data.
        Actual applicant submissions, payment records and document access
        will be connected through the backend.
      </p>
    </div>
  );
};

export default ApplicationManagement;
