
import { useMemo, useState } from "react";
import {
  FaTasks,
  FaClock,
  FaCheckCircle,
  FaExclamationCircle,
  FaSearch,
  FaEye,
  FaTimes,
  FaCalendarAlt,
  FaUserShield,
  FaBuilding,
  FaFileAlt,
  FaPlay,
  FaClipboardList,
} from "react-icons/fa";

const initialTasks = [
  {
    id: "AUD-2026-001",
    title: "Application Document Audit",
    type: "Document Verification",
    module: "Recruitment Applications",
    circular: "Lecturer Recruitment - CSE",
    department: "Department of CSE",
    assignedBy: "Register Office",
    assignedDate: "10 Dec 2026",
    deadline: "20 Dec 2026",
    status: "Assigned",
    priority: "High",
    description:
      "Review the availability and completeness of the required documents for the assigned applications.",
    scope: [
      "Review document availability and file metadata.",
      "Check whether required document categories are present.",
      "Record missing or unreadable document observations.",
    ],
    restrictions: [
      "Do not modify applicant-submitted documents.",
      "Do not approve or reject the recruitment application.",
      "Do not access applications outside the assigned records.",
    ],
    records: 12,
  },
  {
    id: "AUD-2026-002",
    title: "Application Verification Audit",
    type: "Verification Audit",
    module: "Department Verification",
    circular: "Administrative Officer Recruitment",
    department: "Department of Administration",
    assignedBy: "Register Office",
    assignedDate: "11 Dec 2026",
    deadline: "22 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    description:
      "Review the verification activity records for the specifically assigned applications and identify missing audit information.",
    scope: [
      "Review assigned verification activity records.",
      "Check whether review decisions have supporting remarks.",
      "Identify missing or inconsistent verification log entries.",
    ],
    restrictions: [
      "Do not change department verification decisions.",
      "Do not edit or delete historical audit records.",
      "Do not access unrelated department records.",
    ],
    records: 8,
  },
  {
    id: "AUD-2026-003",
    title: "Recruitment Activity Log Review",
    type: "Audit Trail Review",
    module: "Recruitment Activity Logs",
    circular: "Office Assistant Recruitment",
    department: "Register Office",
    assignedBy: "Register Office",
    assignedDate: "12 Dec 2026",
    deadline: "25 Dec 2026",
    status: "Assigned",
    priority: "Low",
    description:
      "Inspect the assigned recruitment activity logs and prepare observations about incomplete or inconsistent activity records.",
    scope: [
      "Review only the activity logs included in this assignment.",
      "Identify missing activity descriptions or timestamps.",
      "Prepare an observation summary for the Register Office.",
    ],
    restrictions: [
      "Audit logs are read-only.",
      "Do not modify historical records.",
      "Do not perform administrative actions.",
    ],
    records: 15,
  },
  {
    id: "AUD-2026-004",
    title: "Payment Record Audit",
    type: "Payment Record Review",
    module: "Payment Verification",
    circular: "Lecturer Recruitment - Botany",
    department: "Department of Botany",
    assignedBy: "Register Office",
    assignedDate: "08 Dec 2026",
    deadline: "16 Dec 2026",
    status: "In Progress",
    priority: "High",
    description:
      "Review the assigned payment verification records and identify missing payment references or inconsistencies.",
    scope: [
      "Inspect assigned payment record information.",
      "Check payment reference and verification status.",
      "Submit observations to the Register Office.",
    ],
    restrictions: [
      "Do not approve or reject payments.",
      "Do not change payment information.",
      "Do not access payment records outside this assignment.",
    ],
    records: 6,
  },
];

const statusStyles = {
  Assigned: "bg-blue-50 text-blue-700 border-blue-200",
  "In Progress": "bg-amber-50 text-amber-700 border-amber-200",
};

const priorityStyles = {
  High: "bg-red-50 text-red-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-slate-100 text-slate-600",
};

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="mt-2 text-2xl font-bold text-slate-800">{value}</h3>
      </div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
        <Icon size={21} />
      </div>
    </div>
  </div>
);

const TaskDetailsModal = ({ task, onClose }) => {
  if (!task) return null;

  return (
    <div
      className="fixed inset-0 z-70 flex items-center justify-center bg-slate-950/50 p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Assigned Task Details
            </p>
            <h2 className="mt-2 text-lg font-bold text-slate-800 sm:text-xl">
              {task.title}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{task.id}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close details"
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Task Type</p>
              <p className="mt-1 font-semibold text-slate-800">{task.type}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Module</p>
              <p className="mt-1 font-semibold text-slate-800">{task.module}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Related Circular</p>
              <p className="mt-1 font-semibold text-slate-800">{task.circular}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Department / Office</p>
              <p className="mt-1 font-semibold text-slate-800">{task.department}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Assigned By</p>
              <p className="mt-1 font-semibold text-slate-800">{task.assignedBy}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Assigned Records</p>
              <p className="mt-1 font-semibold text-slate-800">{task.records} records</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">Task Description</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {task.description}
            </p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-semibold text-slate-800">
              <FaClipboardList className="text-blue-700" />
              Authorized Scope
            </h3>
            <ul className="mt-3 space-y-2">
              {task.scope.map((item, index) => (
                <li key={index} className="flex gap-2 text-sm text-slate-600">
                  <FaCheckCircle className="mt-1 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-red-100 bg-red-50 p-4">
            <h3 className="flex items-center gap-2 font-semibold text-red-800">
              <FaExclamationCircle />
              Restrictions
            </h3>
            <ul className="mt-3 space-y-2">
              {task.restrictions.map((item, index) => (
                <li key={index} className="flex gap-2 text-sm text-red-700">
                  <span className="mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Assigned Date</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {task.assignedDate}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Deadline</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {task.deadline}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Current Status</p>
              <span className={`mt-1 inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[task.status]}`}>
                {task.status}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-200 p-4 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const AssignedTasks = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedTask, setSelectedTask] = useState(null);

  const taskTypes = [...new Set(tasks.map((task) => task.type))];

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        task.id.toLowerCase().includes(search) ||
        task.title.toLowerCase().includes(search) ||
        task.circular.toLowerCase().includes(search) ||
        task.department.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesType =
        typeFilter === "All" || task.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [tasks, searchTerm, statusFilter, typeFilter]);

  const assignedCount = tasks.filter(
    (task) => task.status === "Assigned"
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const totalRecords = tasks.reduce(
    (total, task) => total + task.records,
    0
  );

  const handleStartTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId && task.status === "Assigned"
          ? { ...task, status: "In Progress" }
          : task
      )
    );

    setSelectedTask(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FaTasks className="text-blue-700" />
            <span>Audit Workspace</span>
            <span>/</span>
            <span className="text-slate-700">Assigned Tasks</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            Assigned Tasks
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage tasks assigned to your Audit account.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
          <FaUserShield />
          Temporary Audit Access
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Active Tasks"
          value={tasks.length}
          icon={FaTasks}
          color="bg-blue-50 text-blue-700"
        />
        <StatCard
          title="Newly Assigned"
          value={assignedCount}
          icon={FaClipboardList}
          color="bg-indigo-50 text-indigo-700"
        />
        <StatCard
          title="In Progress"
          value={inProgressCount}
          icon={FaClock}
          color="bg-amber-50 text-amber-700"
        />
        <StatCard
          title="Assigned Records"
          value={totalRecords}
          icon={FaFileAlt}
          color="bg-emerald-50 text-emerald-700"
        />
      </div>

      {/* Access Notice */}
      <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <FaUserShield className="mt-0.5 shrink-0 text-blue-700" />
        <div>
          <h3 className="text-sm font-semibold text-blue-900">
            Restricted Task Access
          </h3>
          <p className="mt-1 text-xs leading-5 text-blue-800">
            Only tasks and records explicitly assigned to your account are
            displayed here. Your access is limited by the assigned task scope
            and permissions.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4">
          <h2 className="font-semibold text-slate-800">Task List</h2>
          <p className="mt-1 text-xs text-slate-500">
            Search and filter your assigned tasks.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search task, ID, circular..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
          </select>

          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="All">All Task Types</option>
            {taskTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tasks Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-1 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold text-slate-800">
            Assigned Task Records
          </h2>
          <p className="text-xs text-slate-500">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-262.5 text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Task Information</th>
                <th className="px-5 py-4 font-semibold">Circular / Module</th>
                <th className="px-5 py-4 font-semibold">Department</th>
                <th className="px-5 py-4 font-semibold">Deadline</th>
                <th className="px-5 py-4 font-semibold">Priority</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <tr key={task.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {task.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{task.id}</p>
                      <p className="mt-1 text-xs text-blue-700">{task.type}</p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-700">
                        {task.circular}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {task.module}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      <div className="flex items-center gap-2">
                        <FaBuilding className="shrink-0 text-slate-400" />
                        {task.department}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <FaCalendarAlt className="text-slate-400" />
                        {task.deadline}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[task.priority]}`}>
                        {task.priority}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[task.status]}`}>
                        {task.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedTask(task)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                        >
                          <FaEye />
                          Details
                        </button>

                        {task.status === "Assigned" && (
                          <button
                            type="button"
                            onClick={() => handleStartTask(task.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
                          >
                            <FaPlay size={10} />
                            Start
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <FaExclamationCircle className="mx-auto text-3xl text-slate-300" />
                    <p className="mt-3 font-semibold text-slate-700">
                      No tasks found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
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
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-xs leading-5 text-amber-800">
          <strong>Demo data:</strong> The task list and Start Task action
          currently use local sample data. In the backend, task visibility,
          assignment validity, access scope, and status changes must be
          verified by the server using the authenticated user's permissions.
        </p>
      </div>

      {/* Task Details Modal */}
      <TaskDetailsModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </div>
  );
};

export default AssignedTasks;
