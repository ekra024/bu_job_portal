
import { useMemo, useState } from "react";
import {
  FaChartBar,
  FaFileAlt,
  FaUsers,
  FaMoneyBillWave,
  FaCheckCircle,
  
  FaDownload,
  FaSearch,

  FaTimes,
} from "react-icons/fa";

const reportData = {
  "Circular-wise Applications": [
    {
      id: 1,
      name: "Lecturer - CSE",
      department: "CSE",
      total: 45,
      approved: 30,
      pending: 10,
      rejected: 5,
    },
    {
      id: 2,
      name: "Administrative Officer",
      department: "Administration",
      total: 32,
      approved: 20,
      pending: 8,
      rejected: 4,
    },
    {
      id: 3,
      name: "Lecturer - Botany",
      department: "Botany",
      total: 28,
      approved: 18,
      pending: 6,
      rejected: 4,
    },
    {
      id: 4,
      name: "Office Assistant",
      department: "Administration",
      total: 36,
      approved: 25,
      pending: 7,
      rejected: 4,
    },
  ],

  "Department-wise Applications": [
    {
      id: 1,
      name: "Computer Science and Engineering",
      department: "CSE",
      total: 45,
      approved: 30,
      pending: 10,
      rejected: 5,
    },
    {
      id: 2,
      name: "Botany",
      department: "Botany",
      total: 28,
      approved: 18,
      pending: 6,
      rejected: 4,
    },
    {
      id: 3,
      name: "Mathematics",
      department: "Mathematics",
      total: 24,
      approved: 16,
      pending: 5,
      rejected: 3,
    },
    {
      id: 4,
      name: "Administration",
      department: "Administration",
      total: 32,
      approved: 20,
      pending: 8,
      rejected: 4,
    },
  ],

  "Payment Summary": [
    {
      id: 1,
      name: "Lecturer - CSE",
      department: "CSE",
      total: 45,
      paid: 40,
      pending: 3,
      rejected: 2,
      amount: 40000,
    },
    {
      id: 2,
      name: "Administrative Officer",
      department: "Administration",
      total: 32,
      paid: 28,
      pending: 2,
      rejected: 2,
      amount: 28000,
    },
    {
      id: 3,
      name: "Lecturer - Botany",
      department: "Botany",
      total: 28,
      paid: 25,
      pending: 2,
      rejected: 1,
      amount: 25000,
    },
  ],

  "Verification Progress": [
    {
      id: 1,
      name: "Lecturer - CSE",
      department: "CSE",
      total: 45,
      completed: 30,
      pending: 10,
      issue: 5,
    },
    {
      id: 2,
      name: "Administrative Officer",
      department: "Administration",
      total: 32,
      completed: 20,
      pending: 8,
      issue: 4,
    },
    {
      id: 3,
      name: "Lecturer - Botany",
      department: "Botany",
      total: 28,
      completed: 18,
      pending: 6,
      issue: 4,
    },
  ],

  "Shortlisted Candidates": [
    {
      id: 1,
      name: "Rahim Ahmed",
      department: "CSE",
      circular: "Lecturer - CSE",
      applicationId: "APP-2026-001",
      status: "Shortlisted",
    },
    {
      id: 2,
      name: "Nusrat Jahan",
      department: "Botany",
      circular: "Lecturer - Botany",
      applicationId: "APP-2026-003",
      status: "Shortlisted",
    },
    {
      id: 3,
      name: "Karim Hasan",
      department: "CSE",
      circular: "Lecturer - CSE",
      applicationId: "APP-2026-004",
      status: "Not Shortlisted",
    },
    {
      id: 4,
      name: "Sadia Akter",
      department: "Administration",
      circular: "Administrative Officer",
      applicationId: "APP-2026-005",
      status: "Shortlisted",
    },
  ],

  "Event Participation": [
    {
      id: 1,
      name: "Lecturer CSE Written Examination",
      department: "CSE",
      participants: 30,
      attended: 27,
      absent: 3,
      date: "2026-12-15",
    },
    {
      id: 2,
      name: "Botany Interview",
      department: "Botany",
      participants: 18,
      attended: 16,
      absent: 2,
      date: "2026-12-18",
    },
    {
      id: 3,
      name: "Administrative Officer Interview",
      department: "Administration",
      participants: 20,
      attended: 18,
      absent: 2,
      date: "2026-12-20",
    },
  ],

  "Recruitment Results": [
    {
      id: 1,
      name: "Rahim Ahmed",
      department: "CSE",
      circular: "Lecturer - CSE",
      applicationId: "APP-2026-001",
      result: "Selected",
    },
    {
      id: 2,
      name: "Nusrat Jahan",
      department: "Botany",
      circular: "Lecturer - Botany",
      applicationId: "APP-2026-003",
      result: "Selected",
    },
    {
      id: 3,
      name: "Sadia Akter",
      department: "Administration",
      circular: "Administrative Officer",
      applicationId: "APP-2026-005",
      result: "Waiting List",
    },
  ],
};

const reportTypes = Object.keys(reportData);

const reportDescriptions = {
  "Circular-wise Applications":
    "Application statistics for each recruitment circular.",
  "Department-wise Applications":
    "Compare application statistics across departments.",
  "Payment Summary":
    "Review payment collection and transaction status.",
  "Verification Progress":
    "Monitor departmental application verification progress.",
  "Shortlisted Candidates":
    "Review shortlisted and non-shortlisted applicants.",
  "Event Participation":
    "Examine attendance in recruitment examinations and interviews.",
  "Recruitment Results":
    "Review published recruitment results and candidate outcomes.",
};

const ReportsManagement = () => {
  const [selectedReport, setSelectedReport] = useState(reportTypes[0]);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showDetails, setShowDetails] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const rows = reportData[selectedReport];

  const departments = [
    "All",
    ...new Set(rows.map((item) => item.department)),
  ];

  const filteredRows = useMemo(() => {
    return rows.filter((item) => {
      const searchableText = Object.values(item)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        search.toLowerCase()
      );

      const matchesDepartment =
        departmentFilter === "All" ||
        item.department === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [rows, search, departmentFilter]);

  const summary = useMemo(() => {
    const totalApplications = reportData[
      "Circular-wise Applications"
    ].reduce((sum, item) => sum + item.total, 0);

    const totalApproved = reportData[
      "Circular-wise Applications"
    ].reduce((sum, item) => sum + item.approved, 0);

    const totalPayments = reportData["Payment Summary"].reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const totalShortlisted = reportData[
      "Shortlisted Candidates"
    ].filter((item) => item.status === "Shortlisted").length;

    return {
      totalApplications,
      totalApproved,
      totalPayments,
      totalShortlisted,
    };
  }, []);

  const exportCSV = () => {
    if (!filteredRows.length) return;

    const headers = Object.keys(filteredRows[0]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...filteredRows.map((row) =>
        headers.map((header) => escapeCSV(row[header])).join(",")
      ),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${selectedReport
      .toLowerCase()
      .replaceAll(" ", "-")}-report.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const renderStatus = (status) => {
    const styles = {
      Shortlisted: "bg-green-100 text-green-700",
      "Not Shortlisted": "bg-red-100 text-red-700",
      Selected: "bg-green-100 text-green-700",
      "Waiting List": "bg-amber-100 text-amber-700",
    };

    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          styles[status] || "bg-gray-100 text-gray-600"
        }`}
      >
        {status}
      </span>
    );
  };

  const renderTableHeaders = () => {
    switch (selectedReport) {
      case "Circular-wise Applications":
      case "Department-wise Applications":
        return (
          <>
            <th className="px-5 py-4">Circular / Department</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Total</th>
            <th className="px-5 py-4">Approved</th>
            <th className="px-5 py-4">Pending</th>
            <th className="px-5 py-4">Rejected</th>
          </>
        );

      case "Payment Summary":
        return (
          <>
            <th className="px-5 py-4">Circular</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Total</th>
            <th className="px-5 py-4">Paid</th>
            <th className="px-5 py-4">Pending</th>
            <th className="px-5 py-4">Rejected</th>
            <th className="px-5 py-4">Amount</th>
          </>
        );

      case "Verification Progress":
        return (
          <>
            <th className="px-5 py-4">Circular</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Total</th>
            <th className="px-5 py-4">Completed</th>
            <th className="px-5 py-4">Pending</th>
            <th className="px-5 py-4">Issues</th>
          </>
        );

      case "Shortlisted Candidates":
        return (
          <>
            <th className="px-5 py-4">Applicant</th>
            <th className="px-5 py-4">Application ID</th>
            <th className="px-5 py-4">Circular</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Status</th>
          </>
        );

      case "Event Participation":
        return (
          <>
            <th className="px-5 py-4">Event</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Participants</th>
            <th className="px-5 py-4">Attended</th>
            <th className="px-5 py-4">Absent</th>
            <th className="px-5 py-4">Event Date</th>
          </>
        );

      case "Recruitment Results":
        return (
          <>
            <th className="px-5 py-4">Applicant</th>
            <th className="px-5 py-4">Application ID</th>
            <th className="px-5 py-4">Circular</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Result</th>
          </>
        );

      default:
        return null;
    }
  };

  const renderTableRow = (item) => {
    switch (selectedReport) {
      case "Circular-wise Applications":
      case "Department-wise Applications":
        return (
          <>
            <td className="px-5 py-4 font-medium text-gray-800">
              {item.name}
            </td>
            <td className="px-5 py-4">{item.department}</td>
            <td className="px-5 py-4">{item.total}</td>
            <td className="px-5 py-4 text-green-600">
              {item.approved}
            </td>
            <td className="px-5 py-4 text-amber-600">
              {item.pending}
            </td>
            <td className="px-5 py-4 text-red-600">
              {item.rejected}
            </td>
          </>
        );

      case "Payment Summary":
        return (
          <>
            <td className="px-5 py-4 font-medium">{item.name}</td>
            <td className="px-5 py-4">{item.department}</td>
            <td className="px-5 py-4">{item.total}</td>
            <td className="px-5 py-4 text-green-600">{item.paid}</td>
            <td className="px-5 py-4 text-amber-600">{item.pending}</td>
            <td className="px-5 py-4 text-red-600">{item.rejected}</td>
            <td className="px-5 py-4 font-semibold">
              ৳{item.amount.toLocaleString("en-BD")}
            </td>
          </>
        );

      case "Verification Progress":
        return (
          <>
            <td className="px-5 py-4 font-medium">{item.name}</td>
            <td className="px-5 py-4">{item.department}</td>
            <td className="px-5 py-4">{item.total}</td>
            <td className="px-5 py-4 text-green-600">
              {item.completed}
            </td>
            <td className="px-5 py-4 text-amber-600">
              {item.pending}
            </td>
            <td className="px-5 py-4 text-red-600">{item.issue}</td>
          </>
        );

      case "Shortlisted Candidates":
        return (
          <>
            <td className="px-5 py-4 font-medium">{item.name}</td>
            <td className="px-5 py-4">{item.applicationId}</td>
            <td className="px-5 py-4">{item.circular}</td>
            <td className="px-5 py-4">{item.department}</td>
            <td className="px-5 py-4">
              {renderStatus(item.status)}
            </td>
          </>
        );

      case "Event Participation":
        return (
          <>
            <td className="px-5 py-4 font-medium">{item.name}</td>
            <td className="px-5 py-4">{item.department}</td>
            <td className="px-5 py-4">{item.participants}</td>
            <td className="px-5 py-4 text-green-600">
              {item.attended}
            </td>
            <td className="px-5 py-4 text-red-600">{item.absent}</td>
            <td className="px-5 py-4">{item.date}</td>
          </>
        );

      case "Recruitment Results":
        return (
          <>
            <td className="px-5 py-4 font-medium">{item.name}</td>
            <td className="px-5 py-4">{item.applicationId}</td>
            <td className="px-5 py-4">{item.circular}</td>
            <td className="px-5 py-4">{item.department}</td>
            <td className="px-5 py-4">
              {renderStatus(item.result)}
            </td>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Reports Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Generate and review recruitment-related reports.
          </p>
        </div>

        <button
          onClick={exportCSV}
          disabled={filteredRows.length === 0}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FaDownload />
          Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Applications",
            value: summary.totalApplications,
            icon: <FaFileAlt />,
            color: "bg-blue-100 text-blue-600",
          },
          {
            label: "Verified Applications",
            value: summary.totalApproved,
            icon: <FaCheckCircle />,
            color: "bg-green-100 text-green-600",
          },
          {
            label: "Payment Collection",
            value: `৳${summary.totalPayments.toLocaleString("en-BD")}`,
            icon: <FaMoneyBillWave />,
            color: "bg-purple-100 text-purple-600",
          },
          {
            label: "Shortlisted Candidates",
            value: summary.totalShortlisted,
            icon: <FaUsers />,
            color: "bg-amber-100 text-amber-600",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-800">
                  {stat.value}
                </h2>
              </div>
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg ${stat.color}`}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Report Selection */}
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="font-semibold text-gray-800">
            Select Report Type
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose a report category to view its information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {reportTypes.map((type) => (
            <button
              key={type}
              onClick={() => {
                setSelectedReport(type);
                setSearch("");
                setDepartmentFilter("All");
              }}
              className={`rounded-lg border p-4 text-left transition ${
                selectedReport === type
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-2">
                <FaChartBar
                  className={
                    selectedReport === type
                      ? "text-blue-600"
                      : "text-gray-400"
                  }
                />
                <span className="text-sm font-semibold text-gray-800">
                  {type}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-gray-500">
                {reportDescriptions[type]}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Report Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-800">
            {selectedReport}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {reportDescriptions[selectedReport]}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search report..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department === "All"
                    ? "All Departments"
                    : department}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-187.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                {renderTableHeaders()}
                <th className="px-5 py-4 text-center">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredRows.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  {renderTableRow(item)}
                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => {
                        setSelectedRow(item);
                        setShowDetails(true);
                      }}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-100"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRows.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No report records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredRows.length} of {rows.length} records
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && selectedRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Report Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedReport}
                </p>
              </div>

              <button
                onClick={() => setShowDetails(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-3 p-5">
              {Object.entries(selectedRow)
                .filter(([key]) => key !== "id")
                .map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-col gap-1 border-b border-gray-100 pb-3 sm:flex-row sm:justify-between"
                  >
                    <span className="text-sm capitalize text-gray-500">
                      {key.replace(/([A-Z])/g, " $1")}
                    </span>
                    <span className="wrap-break-words text-sm font-semibold text-gray-800 sm:max-w-[60%] sm:text-right">
                      {typeof value === "number" &&
                      key === "amount"
                        ? `৳${value.toLocaleString("en-BD")}`
                        : value}
                    </span>
                  </div>
                ))}
            </div>

            <div className="border-t p-5 text-right">
              <button
                onClick={() => setShowDetails(false)}
                className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200"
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

export default ReportsManagement;
