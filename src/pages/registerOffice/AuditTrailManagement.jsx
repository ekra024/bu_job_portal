
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaFilter,
  FaEye,
  FaDownload,
  FaClipboardList,
  FaClock,
  FaUsers,
  FaShieldAlt,
  FaTimes,
  FaLock,
} from "react-icons/fa";

const initialLogs = [
  {
    id: "LOG-1001",
    user: "Admin User",
    email: "admin@bu.ac.bd",
    role: "Register Office",
    action: "Circular Published",
    module: "Recruitment Circulars",
    description: "Published Lecturer recruitment circular for CSE.",
    target: "Lecturer - CSE",
    date: "2026-12-13",
    time: "09:30 AM",
    ip: "192.168.1.10",
    status: "Success",
    before: "Draft",
    after: "Published",
  },
  {
    id: "LOG-1002",
    user: "Admin User",
    email: "admin@bu.ac.bd",
    role: "Register Office",
    action: "Application Forwarded",
    module: "Forward Applications",
    description: "Forwarded an application to the CSE department.",
    target: "APP-1001",
    date: "2026-12-13",
    time: "10:15 AM",
    ip: "192.168.1.10",
    status: "Success",
    before: "Submitted",
    after: "Forwarded",
  },
  {
    id: "LOG-1003",
    user: "Rahim Ahmed",
    email: "rahim@example.com",
    role: "Audit",
    action: "Task Submitted",
    module: "Delegated Access",
    description: "Submitted document verification report.",
    target: "AUD-001",
    date: "2026-12-12",
    time: "11:20 AM",
    ip: "192.168.1.20",
    status: "Success",
    before: "Active",
    after: "Submitted",
  },
  {
    id: "LOG-1004",
    user: "Admin User",
    email: "admin@bu.ac.bd",
    role: "Register Office",
    action: "Assignment Created",
    module: "Delegated Access",
    description: "Created a document verification assignment.",
    target: "AUD-001",
    date: "2026-12-12",
    time: "09:45 AM",
    ip: "192.168.1.10",
    status: "Success",
    before: "Not Assigned",
    after: "Active",
  },
  {
    id: "LOG-1005",
    user: "Karim Hasan",
    email: "karim@example.com",
    role: "Department Office",
    action: "Application Verified",
    module: "Department Verification",
    description: "Verified applicant documents.",
    target: "APP-1002",
    date: "2026-12-11",
    time: "02:30 PM",
    ip: "192.168.1.30",
    status: "Success",
    before: "Under Review",
    after: "Verification Completed",
  },
  {
    id: "LOG-1006",
    user: "Admin User",
    email: "admin@bu.ac.bd",
    role: "Register Office",
    action: "Payment Verified",
    module: "Payment Verification",
    description: "Verified application fee payment.",
    target: "PAY-001",
    date: "2026-12-10",
    time: "12:00 PM",
    ip: "192.168.1.10",
    status: "Success",
    before: "Pending",
    after: "Verified",
  },
  {
    id: "LOG-1007",
    user: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Audit",
    action: "Unauthorized Access Attempt",
    module: "User Management",
    description: "Attempted to access an unassigned administrative module.",
    target: "User Management",
    date: "2026-12-10",
    time: "03:10 PM",
    ip: "192.168.1.25",
    status: "Blocked",
    before: "No Access",
    after: "Access Denied",
  },
  {
    id: "LOG-1008",
    user: "Admin User",
    email: "admin@bu.ac.bd",
    role: "Register Office",
    action: "Assignment Revoked",
    module: "Delegated Access",
    description: "Revoked an Audit user's delegated assignment.",
    target: "AUD-004",
    date: "2026-12-09",
    time: "04:15 PM",
    ip: "192.168.1.10",
    status: "Success",
    before: "Active",
    after: "Revoked",
  },
  {
    id: "LOG-1009",
    user: "Admin User",
    email: "admin@bu.ac.bd",
    role: "Register Office",
    action: "Result Published",
    module: "Results Management",
    description: "Published the final recruitment result.",
    target: "Lecturer - CSE",
    date: "2026-12-08",
    time: "01:00 PM",
    ip: "192.168.1.10",
    status: "Success",
    before: "Draft",
    after: "Published",
  },
];

const actionTypes = [
  "Circular Published",
  "Application Forwarded",
  "Application Verified",
  "Payment Verified",
  "Task Submitted",
  "Assignment Created",
  "Assignment Revoked",
  "Result Published",
  "Unauthorized Access Attempt",
];

const roles = [
  "Register Office",
  "Department Office",
  "Applicant",
  "Audit",
];

const statusStyles = {
  Success: "bg-green-100 text-green-700",
  Blocked: "bg-red-100 text-red-700",
  Failed: "bg-orange-100 text-orange-700",
};

const AuditTrailManagement = () => {
  const [logs] = useState(initialLogs);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [actionFilter, setActionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedLog, setSelectedLog] = useState(null);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const query = search.toLowerCase();

      const matchesSearch =
        log.id.toLowerCase().includes(query) ||
        log.user.toLowerCase().includes(query) ||
        log.action.toLowerCase().includes(query) ||
        log.module.toLowerCase().includes(query) ||
        log.target.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "All" || log.role === roleFilter;

      const matchesAction =
        actionFilter === "All" || log.action === actionFilter;

      const matchesStatus =
        statusFilter === "All" || log.status === statusFilter;

      const matchesStart =
        !startDate || log.date >= startDate;

      const matchesEnd =
        !endDate || log.date <= endDate;

      return (
        matchesSearch &&
        matchesRole &&
        matchesAction &&
        matchesStatus &&
        matchesStart &&
        matchesEnd
      );
    });
  }, [
    logs,
    search,
    roleFilter,
    actionFilter,
    statusFilter,
    startDate,
    endDate,
  ]);

  const today = new Date().toISOString().slice(0, 10);

  const stats = [
    {
      label: "Total Activities",
      value: logs.length,
      icon: <FaClipboardList />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Today's Activities",
      value: logs.filter((log) => log.date === today).length,
      icon: <FaClock />,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Unique Users",
      value: new Set(logs.map((log) => log.email)).size,
      icon: <FaUsers />,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Security Events",
      value: logs.filter((log) => log.status === "Blocked").length,
      icon: <FaShieldAlt />,
      color: "bg-red-50 text-red-600",
    },
  ];

  const exportCSV = () => {
    const headers = [
      "Log ID",
      "User",
      "Email",
      "Role",
      "Action",
      "Module",
      "Description",
      "Target",
      "Date",
      "Time",
      "IP Address",
      "Status",
      "Before",
      "After",
    ];

    const rows = filteredLogs.map((log) => [
      log.id,
      log.user,
      log.email,
      log.role,
      log.action,
      log.module,
      log.description,
      log.target,
      log.date,
      log.time,
      log.ip,
      log.status,
      log.before,
      log.after,
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "university-audit-trail.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setRoleFilter("All");
    setActionFilter("All");
    setStatusFilter("All");
    setStartDate("");
    setEndDate("");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Audit Trail Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor and review important activities across the recruitment system.
          </p>
        </div>

        <button
          onClick={exportCSV}
          disabled={filteredLogs.length === 0}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FaDownload />
          Export CSV
        </button>
      </div>

      {/* Security Notice */}
      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <FaLock className="mt-1 shrink-0 text-amber-600" />
        <div>
          <h3 className="font-semibold text-amber-800">
            Immutable Audit Records
          </h3>
          <p className="mt-1 text-sm text-amber-700">
            Audit records are read-only. Users cannot edit or delete historical
            logs through this interface. All sensitive administrative actions
            should be recorded by the backend.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-800">
                  {stat.value}
                </h2>
              </div>
              <div className={`rounded-xl p-3 text-xl ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-semibold text-gray-700">
            <FaFilter />
            Filter Activity Logs
          </div>

          <button
            onClick={resetFilters}
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, user, action, module..."
              className={`${inputClass} pl-9`}
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Action Types</option>
            {actionTypes.map((action) => (
              <option key={action} value={action}>
                {action}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Results</option>
            <option value="Success">Success</option>
            <option value="Blocked">Blocked</option>
            <option value="Failed">Failed</option>
          </select>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">
              From Date
            </label>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">
              To Date
            </label>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Activity Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-800">
            Activity History
          </h2>
          <span className="text-sm text-gray-500">
            {filteredLogs.length} records found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-237.5 text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Log ID</th>
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Action</th>
                <th className="px-5 py-4">Module</th>
                <th className="px-5 py-4">Date & Time</th>
                <th className="px-5 py-4">Result</th>
                <th className="px-5 py-4 text-center">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-gray-700">
                    {log.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {log.user}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {log.role}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-700">
                      {log.action}
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-gray-500">
                      {log.description}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {log.module}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                    <p>{log.date}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      {log.time}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[log.status] || "bg-gray-100 text-gray-600"}`}
                    >
                      {log.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => setSelectedLog(log)}
                      title="View Log Details"
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                    >
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLogs.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No activity logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Details Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b bg-white px-5 py-4">
              <div>
                <h2 className="font-bold text-gray-800">
                  Activity Log Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedLog.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedLog(null)}
                className="text-gray-500 hover:text-red-500"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold text-gray-800">
                  {selectedLog.action}
                </h3>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedLog.status] || "bg-gray-100 text-gray-600"}`}
                >
                  {selectedLog.status}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  ["User", selectedLog.user],
                  ["Email", selectedLog.email],
                  ["Role", selectedLog.role],
                  ["Module", selectedLog.module],
                  ["Target Record", selectedLog.target],
                  ["Date", selectedLog.date],
                  ["Time", selectedLog.time],
                  ["IP Address", selectedLog.ip],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="mt-1 wrap-break-words text-sm font-medium text-gray-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold text-gray-700">
                  Activity Description
                </h4>
                <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                  {selectedLog.description}
                </p>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold text-gray-700">
                  Change History
                </h4>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
                    <p className="text-xs font-medium text-orange-700">
                      Before
                    </p>
                    <p className="mt-2 font-semibold text-gray-800">
                      {selectedLog.before}
                    </p>
                  </div>

                  <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                    <p className="text-xs font-medium text-green-700">
                      After
                    </p>
                    <p className="mt-2 font-semibold text-gray-800">
                      {selectedLog.after}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-600">
                <FaLock className="mt-0.5 shrink-0 text-gray-500" />
                This record is read-only. Editing and deletion are not
                available.
              </div>

              <div className="flex justify-end border-t pt-4">
                <button
                  onClick={() => setSelectedLog(null)}
                  className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditTrailManagement;
