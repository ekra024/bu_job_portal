
import { useMemo, useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEye,
  FaEdit,
  FaBan,
  FaCheckCircle,
  FaClock,
  FaClipboardList,
  FaUserShield,
  FaTimes,
  FaExclamationCircle,
  FaFilter,
  FaPaperPlane,
  FaUndo,
} from "react-icons/fa";

const initialAssignments = [
  {
    id: "AUD-001",
    auditUser: "Rahim Ahmed",
    email: "rahim@example.com",
    taskType: "Document Verification",
    module: "Application Management",
    scopeType: "Application",
    scope: "APP-1001, APP-1002",
    department: "Computer Science and Engineering",
    startDate: "2026-12-01",
    endDate: "2026-12-20",
    instructions: "Verify uploaded educational certificates and supporting documents.",
    status: "Active",
    submission: "",
    reviewRemarks: "",
    createdAt: "2026-12-01",
  },
  {
    id: "AUD-002",
    auditUser: "Karim Hasan",
    email: "karim@example.com",
    taskType: "Application Data Review",
    module: "Application Management",
    scopeType: "Circular",
    scope: "Lecturer - CSE",
    department: "Computer Science and Engineering",
    startDate: "2026-11-20",
    endDate: "2026-12-10",
    instructions: "Review application information for the assigned circular.",
    status: "Submitted",
    submission: "All assigned applications have been reviewed.",
    reviewRemarks: "",
    createdAt: "2026-11-20",
  },
  {
    id: "AUD-003",
    auditUser: "Nusrat Jahan",
    email: "nusrat@example.com",
    taskType: "Payment Record Review",
    module: "Payment Verification",
    scopeType: "Circular",
    scope: "Administrative Officer",
    department: "Administration",
    startDate: "2026-11-15",
    endDate: "2026-11-30",
    instructions: "Check payment references and transaction records.",
    status: "Completed",
    submission: "Payment records reviewed successfully.",
    reviewRemarks: "Work approved.",
    createdAt: "2026-11-15",
  },
  {
    id: "AUD-004",
    auditUser: "Rahim Ahmed",
    email: "rahim@example.com",
    taskType: "Document Verification",
    module: "Application Management",
    scopeType: "Application",
    scope: "APP-1010",
    department: "Botany",
    startDate: "2026-11-10",
    endDate: "2026-11-25",
    instructions: "Check the submitted documents.",
    status: "Returned for Correction",
    submission: "Some documents could not be verified.",
    reviewRemarks: "Please provide a detailed review report.",
    createdAt: "2026-11-10",
  },
];

const auditUsers = [
  { id: "USR-004", name: "Rahim Ahmed", email: "rahim@example.com" },
  { id: "USR-005", name: "Karim Hasan", email: "karim@example.com" },
  { id: "USR-006", name: "Nusrat Jahan", email: "nusrat@example.com" },
];

const taskTypes = [
  "Document Verification",
  "Application Data Review",
  "Payment Record Review",
  "Report Preparation",
  "Notification Review",
];

const modules = [
  "Application Management",
  "Payment Verification",
  "Department Verification Monitoring",
  "Reports Management",
  "Notification Management",
];

const scopeTypes = ["Circular", "Application", "Department"];

const statusStyles = {
  Active: "bg-blue-100 text-blue-700",
  Submitted: "bg-purple-100 text-purple-700",
  "Returned for Correction": "bg-orange-100 text-orange-700",
  Completed: "bg-green-100 text-green-700",
  Revoked: "bg-red-100 text-red-700",
  Expired: "bg-gray-100 text-gray-600",
};

const emptyForm = {
  auditUserId: "",
  taskType: "",
  module: "",
  scopeType: "Circular",
  scope: "",
  department: "",
  startDate: "",
  endDate: "",
  instructions: "",
};

const DelegatedAccessManagement = () => {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [taskFilter, setTaskFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [reviewModal, setReviewModal] = useState(null);
  const [reviewRemarks, setReviewRemarks] = useState("");

  const filteredAssignments = useMemo(() => {
    return assignments.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(query) ||
        item.auditUser.toLowerCase().includes(query) ||
        item.scope.toLowerCase().includes(query) ||
        item.module.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesTask =
        taskFilter === "All" || item.taskType === taskFilter;

      return matchesSearch && matchesStatus && matchesTask;
    });
  }, [assignments, search, statusFilter, taskFilter]);

  const stats = [
    {
      label: "Total Assignments",
      value: assignments.length,
      icon: <FaClipboardList />,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Active",
      value: assignments.filter((a) => a.status === "Active").length,
      icon: <FaClock />,
      color: "text-indigo-600 bg-indigo-50",
    },
    {
      label: "Awaiting Review",
      value: assignments.filter((a) => a.status === "Submitted").length,
      icon: <FaExclamationCircle />,
      color: "text-purple-600 bg-purple-50",
    },
    {
      label: "Completed",
      value: assignments.filter((a) => a.status === "Completed").length,
      icon: <FaCheckCircle />,
      color: "text-green-600 bg-green-50",
    },
  ];

  const openCreateForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (assignment) => {
    if (!["Active", "Returned for Correction"].includes(assignment.status)) {
      alert("Only active or returned assignments can be edited.");
      return;
    }

    const user = auditUsers.find(
      (u) => u.name === assignment.auditUser
    );

    setEditingId(assignment.id);
    setForm({
      auditUserId: user?.id || "",
      taskType: assignment.taskType,
      module: assignment.module,
      scopeType: assignment.scopeType,
      scope: assignment.scope,
      department: assignment.department,
      startDate: assignment.startDate,
      endDate: assignment.endDate,
      instructions: assignment.instructions,
    });
    setShowForm(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const selectedUser = auditUsers.find(
      (u) => u.id === form.auditUserId
    );

    if (!selectedUser) {
      alert("Please select an Audit user.");
      return;
    }

    if (form.endDate < form.startDate) {
      alert("End date cannot be earlier than start date.");
      return;
    }

    if (editingId) {
      setAssignments((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                auditUser: selectedUser.name,
                email: selectedUser.email,
                ...form,
                status: "Active",
                submission: "",
                reviewRemarks: "",
              }
            : item
        )
      );
    } else {
      const newAssignment = {
        id: `AUD-${String(Date.now()).slice(-5)}`,
        auditUser: selectedUser.name,
        email: selectedUser.email,
        ...form,
        status: "Active",
        submission: "",
        reviewRemarks: "",
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setAssignments((prev) => [newAssignment, ...prev]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const revokeAssignment = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to revoke this assignment?"
    );

    if (!confirmed) return;

    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id && item.status === "Active"
          ? { ...item, status: "Revoked" }
          : item
      )
    );
  };

  const openReviewModal = (assignment, action) => {
    setReviewModal({ assignment, action });
    setReviewRemarks("");
  };

  const handleReview = () => {
    if (!reviewRemarks.trim()) {
      alert("Please provide review remarks.");
      return;
    }

    const { assignment, action } = reviewModal;

    setAssignments((prev) =>
      prev.map((item) =>
        item.id === assignment.id
          ? {
              ...item,
              status:
                action === "approve"
                  ? "Completed"
                  : "Returned for Correction",
              reviewRemarks,
            }
          : item
      )
    );

    setReviewModal(null);
    setSelectedAssignment(null);
    setReviewRemarks("");
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const getInputClass = () =>
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Delegated Access Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Assign and monitor limited tasks for Audit users.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <FaPlus />
          Create Assignment
        </button>
      </div>

      {/* Notice */}
      <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <FaUserShield className="mt-1 shrink-0 text-blue-600" />
        <div>
          <h3 className="font-semibold text-blue-800">
            Limited Access Policy
          </h3>
          <p className="mt-1 text-sm text-blue-700">
            Audit users can only access records and modules explicitly
            assigned to them. They cannot manage users, assign roles,
            modify audit logs, or access unrelated records.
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
        <div className="mb-4 flex items-center gap-2 font-semibold text-gray-700">
          <FaFilter />
          Search and Filter
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, user, scope..."
              className={`${getInputClass()} pl-9`}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={getInputClass()}
          >
            <option value="All">All Statuses</option>
            {Object.keys(statusStyles).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={taskFilter}
            onChange={(e) => setTaskFilter(e.target.value)}
            className={getInputClass()}
          >
            <option value="All">All Task Types</option>
            {taskTypes.map((task) => (
              <option key={task} value={task}>
                {task}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Assignment Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-800">
            Assignment Records ({filteredAssignments.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-225 text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Assignment</th>
                <th className="px-5 py-4">Audit User</th>
                <th className="px-5 py-4">Task / Module</th>
                <th className="px-5 py-4">Duration</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredAssignments.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {item.id}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.scopeType}: {item.scope}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-700">
                      {item.auditUser}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-700">
                      {item.taskType}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.module}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    <p>{item.startDate}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      to {item.endDate}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        title="View Details"
                        onClick={() => setSelectedAssignment(item)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <FaEye />
                      </button>

                      {["Active", "Returned for Correction"].includes(
                        item.status
                      ) && (
                        <button
                          title="Edit Assignment"
                          onClick={() => openEditForm(item)}
                          className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100"
                        >
                          <FaEdit />
                        </button>
                      )}

                      {item.status === "Submitted" && (
                        <button
                          title="Review Submission"
                          onClick={() => setSelectedAssignment(item)}
                          className="rounded-lg bg-purple-50 p-2 text-purple-600 hover:bg-purple-100"
                        >
                          <FaClipboardList />
                        </button>
                      )}

                      {item.status === "Active" && (
                        <button
                          title="Revoke Assignment"
                          onClick={() => revokeAssignment(item.id)}
                          className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        >
                          <FaBan />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAssignments.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No assignment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {editingId ? "Edit Assignment" : "Create New Assignment"}
                </h2>
                <p className="text-xs text-gray-500">
                  Configure the Audit user's task and access scope.
                </p>
              </div>
              <button onClick={closeForm} className="text-gray-500 hover:text-red-500">
                <FaTimes size={20} />
              </button>
            </div>

            <form
              onSubmit={handleFormSubmit}
              className="overflow-y-auto p-5"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Select Audit User *
                  </label>
                  <select
                    required
                    value={form.auditUserId}
                    onChange={(e) =>
                      setForm({ ...form, auditUserId: e.target.value })
                    }
                    className={getInputClass()}
                  >
                    <option value="">Choose an Audit user</option>
                    {auditUsers.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name} ({user.email})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Task Type *
                  </label>
                  <select
                    required
                    value={form.taskType}
                    onChange={(e) =>
                      setForm({ ...form, taskType: e.target.value })
                    }
                    className={getInputClass()}
                  >
                    <option value="">Select task type</option>
                    {taskTypes.map((task) => (
                      <option key={task} value={task}>
                        {task}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Assigned Module *
                  </label>
                  <select
                    required
                    value={form.module}
                    onChange={(e) =>
                      setForm({ ...form, module: e.target.value })
                    }
                    className={getInputClass()}
                  >
                    <option value="">Select module</option>
                    {modules.map((module) => (
                      <option key={module} value={module}>
                        {module}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Scope Type *
                  </label>
                  <select
                    value={form.scopeType}
                    onChange={(e) =>
                      setForm({ ...form, scopeType: e.target.value })
                    }
                    className={getInputClass()}
                  >
                    {scopeTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Scope Reference *
                  </label>
                  <input
                    required
                    value={form.scope}
                    onChange={(e) =>
                      setForm({ ...form, scope: e.target.value })
                    }
                    placeholder={
                      form.scopeType === "Application"
                        ? "e.g. APP-1001, APP-1002"
                        : form.scopeType === "Circular"
                          ? "e.g. Lecturer - CSE"
                          : "e.g. Department of CSE"
                    }
                    className={getInputClass()}
                  />
                  <p className="mt-1 text-xs text-gray-400">
                    Enter only the records this Audit user may access.
                  </p>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Department
                  </label>
                  <input
                    value={form.department}
                    onChange={(e) =>
                      setForm({ ...form, department: e.target.value })
                    }
                    placeholder="Enter department"
                    className={getInputClass()}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.startDate}
                    onChange={(e) =>
                      setForm({ ...form, startDate: e.target.value })
                    }
                    className={getInputClass()}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    End Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={form.startDate || undefined}
                    value={form.endDate}
                    onChange={(e) =>
                      setForm({ ...form, endDate: e.target.value })
                    }
                    className={getInputClass()}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Task Instructions *
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={form.instructions}
                    onChange={(e) =>
                      setForm({ ...form, instructions: e.target.value })
                    }
                    placeholder="Describe the assigned responsibilities and expected submission..."
                    className={getInputClass()}
                  />
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                <strong>Access restriction:</strong> This assignment does not
                grant global access. The Audit user must only work within the
                selected task, module, scope and date range.
              </div>

              <div className="mt-5 flex flex-col-reverse justify-end gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {editingId ? "Update Assignment" : "Create Assignment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assignment Details Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b bg-white px-5 py-4">
              <div>
                <h2 className="font-bold text-gray-800">
                  Assignment Details
                </h2>
                <p className="text-xs text-gray-500">
                  {selectedAssignment.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedAssignment(null)}
                className="text-gray-500 hover:text-red-500"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold text-gray-800">
                  {selectedAssignment.auditUser}
                </h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedAssignment.status]}`}
                >
                  {selectedAssignment.status}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  ["Email", selectedAssignment.email],
                  ["Task Type", selectedAssignment.taskType],
                  ["Module", selectedAssignment.module],
                  ["Scope Type", selectedAssignment.scopeType],
                  ["Scope", selectedAssignment.scope],
                  ["Department", selectedAssignment.department || "N/A"],
                  ["Start Date", selectedAssignment.startDate],
                  ["End Date", selectedAssignment.endDate],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold text-gray-700">
                  Task Instructions
                </h4>
                <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                  {selectedAssignment.instructions}
                </p>
              </div>

              {selectedAssignment.submission && (
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-gray-700">
                    Audit Submission
                  </h4>
                  <p className="rounded-lg border border-purple-100 bg-purple-50 p-3 text-sm text-gray-700">
                    {selectedAssignment.submission}
                  </p>
                </div>
              )}

              {selectedAssignment.reviewRemarks && (
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-gray-700">
                    Review Remarks
                  </h4>
                  <p className="rounded-lg border border-amber-100 bg-amber-50 p-3 text-sm text-gray-700">
                    {selectedAssignment.reviewRemarks}
                  </p>
                </div>
              )}

              {selectedAssignment.status === "Submitted" && (
                <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:justify-end">
                  <button
                    onClick={() =>
                      openReviewModal(selectedAssignment, "return")
                    }
                    className="flex items-center justify-center gap-2 rounded-lg border border-orange-300 px-4 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-50"
                  >
                    <FaUndo /> Return for Correction
                  </button>
                  <button
                    onClick={() =>
                      openReviewModal(selectedAssignment, "approve")
                    }
                    className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    <FaCheckCircle /> Approve Submission
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-800">
                {reviewModal.action === "approve"
                  ? "Approve Submission"
                  : "Return for Correction"}
              </h2>
              <button
                onClick={() => setReviewModal(null)}
                className="text-gray-500 hover:text-red-500"
              >
                <FaTimes />
              </button>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Assignment: {reviewModal.assignment.id}
            </p>

            <label className="mb-2 mt-4 block text-sm font-medium text-gray-700">
              Review Remarks *
            </label>
            <textarea
              rows="4"
              value={reviewRemarks}
              onChange={(e) => setReviewRemarks(e.target.value)}
              placeholder="Write your review remarks..."
              className={getInputClass()}
            />

            <div className="mt-4 flex justify-end gap-3">
              <button
                onClick={() => setReviewModal(null)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleReview}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <FaPaperPlane />
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DelegatedAccessManagement;
