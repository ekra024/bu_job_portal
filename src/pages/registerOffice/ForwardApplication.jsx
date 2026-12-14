import { useMemo, useState } from "react";
import {
  FaSearch,
  FaPaperPlane,
  FaBuilding,
  FaClock,
  FaCheckCircle,
  FaFileAlt,
  FaTimes,
  FaHistory,
} from "react-icons/fa";

const initialApplications = [
  {
    id: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    email: "rahim@example.com",
    circular: "Lecturer Recruitment",
    designation: "Lecturer",
    department: "Department of CSE",
    submissionDate: "2026-11-20",
    paymentStatus: "Paid",
    status: "Submitted",
    forwardedTo: null,
    responsiblePerson: null,
    forwardedAt: null,
  },
  {
    id: "APP-2026-002",
    applicantName: "Nusrat Jahan",
    email: "nusrat@example.com",
    circular: "Lecturer Recruitment",
    designation: "Lecturer",
    department: "Department of CSE",
    submissionDate: "2026-11-22",
    paymentStatus: "Paid",
    status: "Submitted",
    forwardedTo: null,
    responsiblePerson: null,
    forwardedAt: null,
  },
  {
    id: "APP-2026-003",
    applicantName: "Karim Uddin",
    email: "karim@example.com",
    circular: "Administrative Officer Recruitment",
    designation: "Administrative Officer",
    department: "Administration",
    submissionDate: "2026-11-25",
    paymentStatus: "Pending",
    status: "Submitted",
    forwardedTo: null,
    responsiblePerson: null,
    forwardedAt: null,
  },
  {
    id: "APP-2026-004",
    applicantName: "Sadia Akter",
    email: "sadia@example.com",
    circular: "Lecturer Recruitment",
    designation: "Lecturer",
    department: "Department of Mathematics",
    submissionDate: "2026-11-27",
    paymentStatus: "Paid",
    status: "Submitted",
    forwardedTo: "Department of Mathematics",
    responsiblePerson: "Mathematics Department Office",
    forwardedAt: "2026-11-28, 10:30 AM",
  },
];

const ForwardApplications = () => {
  const [applications, setApplications] = useState(initialApplications);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [responsiblePerson, setResponsiblePerson] = useState("");
  const [error, setError] = useState("");

  const pendingApplications = applications.filter(
    (item) => item.status === "Submitted",
  );

  const forwardedApplications = applications.filter(
    (item) => item.status === "Forwarded",
  );

  const eligibleApplications = applications.filter(
    (item) =>
      item.status === "Submitted" &&
      ["Paid", "Not Required"].includes(item.paymentStatus),
  );

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch = [
        application.id,
        application.applicantName,
        application.circular,
        application.department,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search);

      const matchesStatus =
        statusFilter === "All" || application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, searchTerm, statusFilter]);

  const openForwardModal = (application) => {
    if (application.status !== "Submitted") return;

    if (!["Paid", "Not Required"].includes(application.paymentStatus)) {
      return;
    }

    setSelectedApplication(application);
    setResponsiblePerson("");
    setError("");
  };

  const handleForward = (e) => {
    e.preventDefault();

    if (!selectedApplication) return;

    if (!responsiblePerson.trim()) {
      setError("Please enter the responsible Department Office person.");
      return;
    }

    const forwardedAt = new Date().toLocaleString();

    setApplications((prev) =>
      prev.map((application) =>
        application.id === selectedApplication.id &&
        application.status === "Submitted"
          ? {
              ...application,
              status: "Forwarded",
              forwardedTo: application.department,
              responsiblePerson: responsiblePerson.trim(),
              forwardedAt,
            }
          : application,
      ),
    );

    setSelectedApplication(null);
    setResponsiblePerson("");
    setError("");
  };

  const getStatusStyle = (status) => {
    return status === "Forwarded"
      ? "bg-green-100 text-green-700"
      : "bg-amber-100 text-amber-700";
  };

  const getPaymentStyle = (status) => {
    return status === "Paid" || status === "Not Required"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Forward Applications
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Forward eligible applications to their respective Department Offices.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: "Awaiting Forwarding",
            value: pendingApplications.length,
            icon: <FaClock />,
            color: "bg-amber-100 text-amber-700",
          },
          {
            title: "Eligible to Forward",
            value: eligibleApplications.length,
            icon: <FaFileAlt />,
            color: "bg-blue-100 text-blue-700",
          },
          {
            title: "Forwarded Applications",
            value: forwardedApplications.length,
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

      {/* Rules Notice */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
        <div className="flex items-start gap-3">
          <FaBuilding className="mt-1 text-blue-700" />
          <div>
            <h3 className="font-semibold text-blue-800">
              Department Assignment Rule
            </h3>
            <p className="mt-1 text-sm text-blue-700">
              Applications can only be forwarded to the department associated
              with their recruitment circular. Applications with pending payment
              are not eligible for forwarding in this demo.
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search application, applicant or department..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          >
            <option value="All">All Status</option>
            <option value="Submitted">Awaiting Forwarding</option>
            <option value="Forwarded">Forwarded</option>
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-800">
            Application Forwarding List
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredApplications.length} applications
          </p>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FaFileAlt className="mx-auto text-4xl text-gray-300" />
            <h3 className="mt-4 font-semibold text-gray-700">
              No applications found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-250 text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Application</th>
                  <th className="px-5 py-4">Applicant</th>
                  <th className="px-5 py-4">Target Department</th>
                  <th className="px-5 py-4">Payment</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredApplications.map((application) => {
                  const canForward =
                    application.status === "Submitted" &&
                    ["Paid", "Not Required"].includes(
                      application.paymentStatus,
                    );

                  return (
                    <tr key={application.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-blue-700">
                          {application.id}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {application.circular}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {application.applicantName}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {application.email}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {application.department}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getPaymentStyle(
                            application.paymentStatus,
                          )}`}
                        >
                          {application.paymentStatus}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            application.status,
                          )}`}
                        >
                          {application.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        {canForward ? (
                          <button
                            onClick={() => openForwardModal(application)}
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                          >
                            <FaPaperPlane />
                            Forward
                          </button>
                        ) : application.status === "Forwarded" ? (
                          <span className="text-xs font-medium text-green-700">
                            Forwarded
                          </span>
                        ) : (
                          <span className="text-xs text-red-600">
                            Payment Pending
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Forwarding History */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
          <FaHistory className="text-blue-700" />
          <h2 className="font-semibold text-gray-800">Forwarding History</h2>
        </div>

        {forwardedApplications.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">
            No applications have been forwarded yet.
          </p>
        ) : (
          <div className="divide-y divide-gray-100">
            {forwardedApplications.map((application) => (
              <div
                key={application.id}
                className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    {application.id} · {application.applicantName}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Forwarded to {application.forwardedTo}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Responsible: {application.responsiblePerson}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Forwarded
                  </span>
                  <p className="mt-2 text-xs text-gray-500">
                    {application.forwardedAt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Forward Confirmation Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Forward Application
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Review the forwarding information.
                </p>
              </div>

              <button
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleForward} className="space-y-5 p-6">
              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs text-gray-500">Application ID</p>
                <p className="mt-1 font-semibold text-blue-700">
                  {selectedApplication.id}
                </p>

                <p className="mt-3 text-xs text-gray-500">Applicant</p>
                <p className="mt-1 font-medium text-gray-800">
                  {selectedApplication.applicantName}
                </p>

                <p className="mt-3 text-xs text-gray-500">
                  Recruitment Circular
                </p>
                <p className="mt-1 font-medium text-gray-800">
                  {selectedApplication.circular}
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Target Department
                </label>
                <input
                  value={selectedApplication.department}
                  readOnly
                  className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-sm text-gray-700 outline-none"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Automatically determined from the recruitment circular.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Responsible Department Office Person *
                </label>
                <input
                  type="text"
                  value={responsiblePerson}
                  onChange={(e) => setResponsiblePerson(e.target.value)}
                  placeholder="Enter responsible person's name or office"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                />
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                <p className="text-xs text-amber-800">
                  Once forwarded, this application will no longer appear in the
                  pending forwarding list. Duplicate forwarding is not allowed
                  in this demo.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedApplication(null)}
                  className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <FaPaperPlane />
                  Confirm Forwarding
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500">
        Demo mode: forwarding records are stored in frontend state. Actual
        department assignment, duplicate prevention, responsible user validation
        and forwarding audit logs will be handled by the backend.
      </p>
    </div>
  );
};

export default ForwardApplications;
