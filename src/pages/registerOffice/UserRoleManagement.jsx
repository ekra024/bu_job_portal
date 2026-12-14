
import { useMemo, useState } from "react";
import {
  FaUsers,
  FaUserShield,
  FaUserCheck,
  FaUserTimes,
  FaSearch,
  FaEye,
  FaEdit,
  FaTimes,
  FaPlus,
  FaEnvelope,
  FaBuilding,
  FaCalendarAlt,
  FaShieldAlt,
} from "react-icons/fa";

const currentUserId = "USR-001";

const initialUsers = [
  {
    id: "USR-001",
    name: "Register Office Admin",
    email: "registeroffice@bu.ac.bd",
    role: "Register Office",
    department: "Administration",
    status: "Active",
    joined: "2026-01-10",
    phone: "01700000001",
  },
  {
    id: "USR-002",
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    role: "Applicant",
    department: "N/A",
    status: "Active",
    joined: "2026-02-12",
    phone: "01700000002",
  },
  {
    id: "USR-003",
    name: "Dr. Karim Hasan",
    email: "karim@bu.ac.bd",
    role: "Department Office",
    department: "CSE",
    status: "Active",
    joined: "2026-03-15",
    phone: "01700000003",
  },
  {
    id: "USR-004",
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Applicant",
    department: "N/A",
    status: "Active",
    joined: "2026-04-20",
    phone: "01700000004",
  },
  {
    id: "USR-005",
    name: "Sadia Akter",
    email: "sadia@bu.ac.bd",
    role: "Audit",
    department: "Administration",
    status: "Active",
    joined: "2026-05-08",
    phone: "01700000005",
  },
  {
    id: "USR-006",
    name: "Dr. Mahmud Rahman",
    email: "mahmud@bu.ac.bd",
    role: "Department Office",
    department: "Botany",
    status: "Active",
    joined: "2026-05-22",
    phone: "01700000006",
  },
  {
    id: "USR-007",
    name: "Karim Uddin",
    email: "karim@example.com",
    role: "Applicant",
    department: "N/A",
    status: "Suspended",
    joined: "2026-06-10",
    phone: "01700000007",
  },
  {
    id: "USR-008",
    name: "Tanvir Hasan",
    email: "tanvir@bu.ac.bd",
    role: "Audit",
    department: "Administration",
    status: "Active",
    joined: "2026-07-01",
    phone: "01700000008",
  },
];

const roles = [
  "Applicant",
  "Register Office",
  "Department Office",
  "Audit",
];

const departments = [
  "Administration",
  "CSE",
  "Botany",
  "Mathematics",
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  role: "Applicant",
  department: "N/A",
  status: "Active",
};

const roleStyles = {
  Applicant: "bg-blue-100 text-blue-700",
  "Register Office": "bg-purple-100 text-purple-700",
  "Department Office": "bg-indigo-100 text-indigo-700",
  Audit: "bg-amber-100 text-amber-700",
};

const UserRoleManagement = () => {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const [selectedUser, setSelectedUser] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const stats = useMemo(
    () => [
      {
        label: "Total Users",
        value: users.length,
        icon: <FaUsers />,
        color: "bg-blue-100 text-blue-600",
      },
      {
        label: "Active Accounts",
        value: users.filter((u) => u.status === "Active").length,
        icon: <FaUserCheck />,
        color: "bg-green-100 text-green-600",
      },
      {
        label: "Suspended Accounts",
        value: users.filter((u) => u.status === "Suspended").length,
        icon: <FaUserTimes />,
        color: "bg-red-100 text-red-600",
      },
      {
        label: "Administrative Users",
        value: users.filter(
          (u) => u.role !== "Applicant"
        ).length,
        icon: <FaUserShield />,
        color: "bg-purple-100 text-purple-600",
      },
    ],
    [users]
  );

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        user.id.toLowerCase().includes(searchText) ||
        user.name.toLowerCase().includes(searchText) ||
        user.email.toLowerCase().includes(searchText) ||
        user.department.toLowerCase().includes(searchText);

      const matchesRole =
        roleFilter === "All" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const openCreateForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setShowForm(true);
  };

  const openEditForm = (user) => {
    if (user.id === currentUserId) {
      return;
    }

    setEditingId(user.id);
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      department: user.department,
      status: user.status,
    });
    setFormError("");
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "role" && value === "Applicant"
        ? { department: "N/A" }
        : {}),
    }));
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim()) {
      setFormError("Name and email address are required.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    const duplicateEmail = users.some(
      (user) =>
        user.email.toLowerCase() === form.email.toLowerCase() &&
        user.id !== editingId
    );

    if (duplicateEmail) {
      setFormError("An account with this email already exists.");
      return;
    }

    if (
      form.role === "Department Office" &&
      (!form.department || form.department === "N/A")
    ) {
      setFormError(
        "Please select a department for the Department Office user."
      );
      return;
    }

    if (editingId) {
      setUsers((previous) =>
        previous.map((user) =>
          user.id === editingId
            ? {
                ...user,
                ...form,
                department:
                  form.role === "Applicant"
                    ? "N/A"
                    : form.department,
              }
            : user
        )
      );
    } else {
      const newUser = {
        ...form,
        id: `USR-${Date.now()}`,
        joined: new Date().toISOString().split("T")[0],
        department:
          form.role === "Applicant" ? "N/A" : form.department,
      };

      setUsers((previous) => [newUser, ...previous]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
    setFormError("");
  };

  const handleStatusChange = (user) => {
    if (user.id === currentUserId) return;

    const nextStatus =
      user.status === "Active" ? "Suspended" : "Active";

    const confirmed = window.confirm(
      `Are you sure you want to change ${user.name}'s account status to ${nextStatus}?`
    );

    if (!confirmed) return;

    setUsers((previous) =>
      previous.map((item) =>
        item.id === user.id
          ? { ...item, status: nextStatus }
          : item
      )
    );

    setSelectedUser((previous) =>
      previous?.id === user.id
        ? { ...previous, status: nextStatus }
        : previous
    );
  };

  const openDetails = (user) => {
    setSelectedUser(user);
    setShowDetails(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            User and Role Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage user accounts, roles and account status.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <FaPlus />
          Add User
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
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

      {/* Role Information */}
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
        <div className="flex items-start gap-3">
          <FaShieldAlt className="mt-1 text-blue-600" />
          <div>
            <h3 className="font-semibold text-gray-800">
              Role and Permission Overview
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              Each user receives access according to their assigned
              role. Audit users receive only the specific tasks and
              permissions delegated by the Register Office.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {roles.map((role) => (
            <div
              key={role}
              className="rounded-lg border border-white bg-white p-3"
            >
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${roleStyles[role]}`}
              >
                {role}
              </span>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                {role === "Applicant" &&
                  "Access recruitment applications and personal dashboard."}
                {role === "Register Office" &&
                  "Manage central recruitment administration."}
                {role === "Department Office" &&
                  "Verify applications assigned to the department."}
                {role === "Audit" &&
                  "Perform only specifically delegated tasks."}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* User Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-800">
            All User Accounts
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Search users and manage their account information.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email or ID..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Roles</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Account Statuses</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-225 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">User</th>
                <th className="px-5 py-4 font-semibold">User ID</th>
                <th className="px-5 py-4 font-semibold">Role</th>
                <th className="px-5 py-4 font-semibold">Department</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="transition hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {user.name}
                      {user.id === currentUserId && (
                        <span className="ml-2 text-xs text-blue-600">
                          (You)
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {user.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {user.id}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${roleStyles[user.role]}`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {user.department}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        user.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => openDetails(user)}
                        title="View Details"
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <FaEye />
                      </button>

                      {user.id !== currentUserId && (
                        <>
                          <button
                            onClick={() => openEditForm(user)}
                            title="Edit User"
                            className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100"
                          >
                            <FaEdit />
                          </button>

                          <button
                            onClick={() => handleStatusChange(user)}
                            title={
                              user.status === "Active"
                                ? "Suspend Account"
                                : "Activate Account"
                            }
                            className={`rounded-lg p-2 ${
                              user.status === "Active"
                                ? "bg-red-50 text-red-600 hover:bg-red-100"
                                : "bg-green-50 text-green-600 hover:bg-green-100"
                            }`}
                          >
                            {user.status === "Active" ? (
                              <FaUserTimes />
                            ) : (
                              <FaUserCheck />
                            )}
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No user accounts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredUsers.length} of {users.length} users
        </div>
      </div>

      {/* Add / Edit User Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {editingId ? "Edit User Account" : "Add New User"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Enter user information and assign an appropriate role.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-5">
              {formError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Full Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="user@example.com"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Assigned Role *
                  </label>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Account Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              {form.role !== "Applicant" && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Department
                  </label>
                  <select
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="N/A">Select Department</option>
                    {departments.map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {form.role === "Audit" && (
                <div className="rounded-lg border border-amber-100 bg-amber-50 p-3 text-sm leading-6 text-amber-800">
                  Audit users must receive specific task assignments
                  through Delegated Access Management. Assigning the
                  Audit role alone does not grant access to recruitment
                  records.
                </div>
              )}

              {form.role === "Department Office" && (
                <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm leading-6 text-blue-800">
                  Department Office users should only access
                  applications belonging to their assigned department.
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse justify-end gap-3 border-t bg-gray-50 p-5 sm:flex-row">
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                {editingId ? "Update User" : "Create User"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Details Modal */}
      {showDetails && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  User Account Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedUser.id}
                </p>
              </div>

              <button
                onClick={() => setShowDetails(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl text-blue-600">
                  <FaUsers />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">
                    {selectedUser.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {selectedUser.email}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <FaUserShield className="text-gray-400" />
                  <span className="text-gray-500">Assigned Role:</span>
                  <span
                    className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${roleStyles[selectedUser.role]}`}
                  >
                    {selectedUser.role}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <FaBuilding className="text-gray-400" />
                  <span className="text-gray-500">Department:</span>
                  <span className="ml-auto font-medium text-gray-800">
                    {selectedUser.department}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <FaEnvelope className="text-gray-400" />
                  <span className="text-gray-500">Email:</span>
                  <span className="ml-auto break-all font-medium text-gray-800">
                    {selectedUser.email}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <FaCalendarAlt className="text-gray-400" />
                  <span className="text-gray-500">Joined:</span>
                  <span className="ml-auto font-medium text-gray-800">
                    {selectedUser.joined}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <FaUserCheck className="text-gray-400" />
                  <span className="text-gray-500">Account Status:</span>
                  <span
                    className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${
                      selectedUser.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {selectedUser.status}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <FaEnvelope className="text-gray-400" />
                  <span className="text-gray-500">Phone:</span>
                  <span className="ml-auto font-medium text-gray-800">
                    {selectedUser.phone || "Not provided"}
                  </span>
                </div>
              </div>

              {selectedUser.id !== currentUserId && (
                <div className="flex flex-col gap-3 border-t pt-5 sm:flex-row">
                  <button
                    onClick={() => {
                      setShowDetails(false);
                      openEditForm(selectedUser);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <FaEdit />
                    Edit Account
                  </button>

                  <button
                    onClick={() => handleStatusChange(selectedUser)}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
                      selectedUser.status === "Active"
                        ? "bg-red-50 text-red-600 hover:bg-red-100"
                        : "bg-green-50 text-green-600 hover:bg-green-100"
                    }`}
                  >
                    {selectedUser.status === "Active"
                      ? "Suspend Account"
                      : "Activate Account"}
                  </button>
                </div>
              )}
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

export default UserRoleManagement;
