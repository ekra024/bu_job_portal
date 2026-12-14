
import { useMemo, useState } from "react";
import {
  FaBell,
  FaSearch,
  FaPlus,
  FaPaperPlane,
  FaEdit,
  FaEye,
  FaTrash,
  FaTimes,
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaEnvelope,
  
  FaCalendarAlt,
  
} from "react-icons/fa";

const initialNotifications = [
  {
    id: "NTF-1001",
    title: "New Recruitment Circular Published",
    category: "Circular Publication",
    recipient: "All Applicants",
    recipientEmail: "All registered applicants",
    message:
      "A new recruitment circular for Lecturer in the Department of CSE has been published. Interested candidates are requested to review the eligibility criteria and submit their applications before the deadline.",
    relatedCircular: "Lecturer - Department of CSE",
    relatedApplication: "N/A",
    date: "2026-12-10",
    status: "Sent",
  },
  {
    id: "NTF-1002",
    title: "Application Forwarded Successfully",
    category: "Application Progress",
    recipient: "Rahim Ahmed",
    recipientEmail: "rahim@example.com",
    message:
      "Your application has been forwarded to the Department of CSE for verification. You will be notified when the department completes its review.",
    relatedCircular: "Lecturer - Department of CSE",
    relatedApplication: "APP-2026-001",
    date: "2026-12-11",
    status: "Sent",
  },
  {
    id: "NTF-1003",
    title: "Correction Required in Application",
    category: "Issue / Correction",
    recipient: "Karim Hasan",
    recipientEmail: "karim@example.com",
    message:
      "Your application requires correction. Please review the issue reported by the department and resubmit the required information.",
    relatedCircular: "Administrative Officer",
    relatedApplication: "APP-2026-002",
    date: "2026-12-11",
    status: "Draft",
  },
  {
    id: "NTF-1004",
    title: "Interview Schedule Published",
    category: "Exam / Interview",
    recipient: "Selected Applicants",
    recipientEmail: "Selected applicants",
    message:
      "The interview schedule has been published. Please check your dashboard for the date, time, and venue.",
    relatedCircular: "Lecturer - Department of CSE",
    relatedApplication: "Multiple Applications",
    date: "2026-12-15",
    status: "Scheduled",
  },
  {
    id: "NTF-1005",
    title: "Recruitment Result Published",
    category: "Result Publication",
    recipient: "Nusrat Jahan",
    recipientEmail: "nusrat@example.com",
    message:
      "The recruitment result has been published. Please log in to your Applicant Dashboard to view your result.",
    relatedCircular: "Lecturer - Department of Botany",
    relatedApplication: "APP-2026-003",
    date: "2026-12-09",
    status: "Failed",
  },
];

const categories = [
  "Circular Publication",
  "Application Progress",
  "Issue / Correction",
  "Exam / Interview",
  "Result Publication",
];

const emptyForm = {
  title: "",
  category: "Application Progress",
  recipient: "Individual Applicant",
  recipientName: "",
  recipientEmail: "",
  relatedCircular: "",
  relatedApplication: "",
  date: new Date().toISOString().split("T")[0],
  message: "",
};

const statusStyles = {
  Sent: "bg-green-100 text-green-700",
  Draft: "bg-gray-100 text-gray-700",
  Scheduled: "bg-blue-100 text-blue-700",
  Failed: "bg-red-100 text-red-700",
};

const NotificationManagement = () => {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const stats = useMemo(
    () => [
      {
        label: "Total Notifications",
        value: notifications.length,
        icon: <FaBell />,
        color: "bg-blue-100 text-blue-600",
      },
      {
        label: "Sent",
        value: notifications.filter((n) => n.status === "Sent").length,
        icon: <FaCheckCircle />,
        color: "bg-green-100 text-green-600",
      },
      {
        label: "Draft",
        value: notifications.filter((n) => n.status === "Draft").length,
        icon: <FaEdit />,
        color: "bg-gray-100 text-gray-600",
      },
      {
        label: "Scheduled",
        value: notifications.filter((n) => n.status === "Scheduled").length,
        icon: <FaClock />,
        color: "bg-indigo-100 text-indigo-600",
      },
      {
        label: "Failed",
        value: notifications.filter((n) => n.status === "Failed").length,
        icon: <FaExclamationCircle />,
        color: "bg-red-100 text-red-600",
      },
    ],
    [notifications]
  );

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        notification.id.toLowerCase().includes(searchText) ||
        notification.title.toLowerCase().includes(searchText) ||
        notification.recipient.toLowerCase().includes(searchText) ||
        notification.relatedApplication.toLowerCase().includes(searchText);

      const matchesCategory =
        categoryFilter === "All" ||
        notification.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" ||
        notification.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [notifications, search, categoryFilter, statusFilter]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setShowModal(true);
  };

  const openEditModal = (notification) => {
    if (notification.status !== "Draft") return;

    setEditingId(notification.id);
    setForm({
      title: notification.title,
      category: notification.category,
      recipient:
        notification.recipient === "All Applicants"
          ? "All Applicants"
          : notification.recipient === "Selected Applicants"
          ? "Selected Applicants"
          : "Individual Applicant",
      recipientName:
        notification.recipient === "All Applicants" ||
        notification.recipient === "Selected Applicants"
          ? ""
          : notification.recipient,
      recipientEmail:
        notification.recipientEmail.includes("@")
          ? notification.recipientEmail
          : "",
      relatedCircular: notification.relatedCircular,
      relatedApplication: notification.relatedApplication,
      date: notification.date,
      message: notification.message,
    });

    setFormError("");
    setShowModal(true);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (sendNow = false) => {
    if (!form.title.trim() || !form.message.trim()) {
      setFormError("Notification title and message are required.");
      return;
    }

    if (
      form.recipient === "Individual Applicant" &&
      (!form.recipientName.trim() || !form.recipientEmail.trim())
    ) {
      setFormError("Applicant name and email are required.");
      return;
    }

    const recipient =
      form.recipient === "Individual Applicant"
        ? form.recipientName
        : form.recipient;

    const recipientEmail =
      form.recipient === "Individual Applicant"
        ? form.recipientEmail
        : form.recipient === "All Applicants"
        ? "All registered applicants"
        : "Selected applicants";

    const newNotification = {
      id: editingId || `NTF-${Date.now()}`,
      title: form.title.trim(),
      category: form.category,
      recipient,
      recipientEmail,
      message: form.message.trim(),
      relatedCircular: form.relatedCircular || "N/A",
      relatedApplication: form.relatedApplication || "N/A",
      date: form.date,
      status: sendNow ? "Sent" : "Draft",
    };

    if (editingId) {
      setNotifications((previous) =>
        previous.map((item) =>
          item.id === editingId ? newNotification : item
        )
      );
    } else {
      setNotifications((previous) => [
        newNotification,
        ...previous,
      ]);
    }

    setShowModal(false);
    setForm(emptyForm);
    setEditingId(null);
    setFormError("");
  };

  const handleSend = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: "Sent" } : item
      )
    );
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this draft notification?"
    );

    if (!confirmed) return;

    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const openDetails = (notification) => {
    setSelectedNotification(notification);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Notification Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create, manage and monitor applicant notifications.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <FaPlus />
          Create Notification
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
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

      {/* Notification Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-800">
            All Notifications
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            View and manage notifications sent to applicants.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notification..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Sent">Sent</option>
              <option value="Draft">Draft</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-225 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">Notification</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Recipient</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredNotifications.map((notification) => (
                <tr
                  key={notification.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {notification.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {notification.id}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {notification.category}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {notification.recipient}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {notification.date}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[notification.status]}`}
                    >
                      {notification.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => openDetails(notification)}
                        title="View Details"
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <FaEye />
                      </button>

                      {notification.status === "Draft" && (
                        <>
                          <button
                            onClick={() => openEditModal(notification)}
                            title="Edit Draft"
                            className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100"
                          >
                            <FaEdit />
                          </button>

                          <button
                            onClick={() => handleSend(notification.id)}
                            title="Send Notification"
                            className="rounded-lg bg-green-50 p-2 text-green-600 hover:bg-green-100"
                          >
                            <FaPaperPlane />
                          </button>

                          <button
                            onClick={() => handleDelete(notification.id)}
                            title="Delete Draft"
                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                          >
                            <FaTrash />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredNotifications.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No notifications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredNotifications.length} of{" "}
          {notifications.length} notifications
        </div>
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {editingId ? "Edit Notification" : "Create Notification"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Prepare an official notification for applicants.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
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
                  Notification Title *
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter notification title"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Recipient *
                  </label>
                  <select
                    name="recipient"
                    value={form.recipient}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Individual Applicant">
                      Individual Applicant
                    </option>
                    <option value="All Applicants">
                      All Applicants
                    </option>
                    <option value="Selected Applicants">
                      Selected Applicants
                    </option>
                  </select>
                </div>
              </div>

              {form.recipient === "Individual Applicant" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Applicant Name *
                    </label>
                    <input
                      name="recipientName"
                      value={form.recipientName}
                      onChange={handleChange}
                      placeholder="Applicant name"
                      className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Applicant Email *
                    </label>
                    <input
                      type="email"
                      name="recipientEmail"
                      value={form.recipientEmail}
                      onChange={handleChange}
                      placeholder="applicant@example.com"
                      className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Related Circular
                  </label>
                  <input
                    name="relatedCircular"
                    value={form.relatedCircular}
                    onChange={handleChange}
                    placeholder="Circular title"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Related Application
                  </label>
                  <input
                    name="relatedApplication"
                    value={form.relatedApplication}
                    onChange={handleChange}
                    placeholder="Application ID (optional)"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Notification Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Notification Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write notification message..."
                  className="w-full resize-y rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse justify-end gap-3 border-t bg-gray-50 p-5 sm:flex-row">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={() => handleSave(false)}
                className="rounded-lg bg-gray-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Save as Draft
              </button>

              <button
                onClick={() => handleSave(true)}
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <FaPaperPlane />
                Save & Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Details Modal */}
      {selectedNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-lg font-bold text-gray-800">
                Notification Details
              </h2>
              <button
                onClick={() => setSelectedNotification(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedNotification.status]}`}
                >
                  {selectedNotification.status}
                </span>
                <h3 className="mt-3 text-xl font-bold text-gray-800">
                  {selectedNotification.title}
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  {selectedNotification.id}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Category</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedNotification.category}
                  </p>
                </div>

                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Recipient</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedNotification.recipient}
                  </p>
                </div>

                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Related Circular</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedNotification.relatedCircular}
                  </p>
                </div>

                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">
                    Related Application
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedNotification.relatedApplication}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Notification Message
                </p>
                <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-sm leading-7 text-gray-600">
                  {selectedNotification.message}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FaCalendarAlt />
                Date: {selectedNotification.date}
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FaEnvelope />
                Recipient: {selectedNotification.recipientEmail}
              </div>
            </div>

            <div className="border-t p-5 text-right">
              <button
                onClick={() => setSelectedNotification(null)}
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

export default NotificationManagement;
