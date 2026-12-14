
import { useMemo, useState } from "react";
import {
  FaBell,
  FaClipboardList,
  FaClock,
  FaFileAlt,
  FaEdit,
  FaExclamationCircle,
  FaCheck,
  FaCheckDouble,
  FaSearch,
  FaTimes,
  FaEye,
  FaCalendarAlt,
  FaFilter,
} from "react-icons/fa";

const initialNotifications = [
  {
    id: 1,
    title: "New Audit Task Assigned",
    message:
      "You have been assigned a new Payment Information Audit task. Please review the assigned payment records and submit your observations within the deadline.",
    type: "Task Assigned",
    referenceId: "AUD-2026-001",
    date: "2026-12-13",
    time: "10:30 AM",
    isRead: false,
    actionLabel: "View Assigned Tasks",
    actionLink: "/audit/assigned-tasks",
  },
  {
    id: 2,
    title: "Task Deadline Reminder",
    message:
      "Your assigned Application Verification Audit task is approaching its submission deadline. Please complete your review and submit the audit report on time.",
    type: "Deadline Reminder",
    referenceId: "AUD-2026-002",
    date: "2026-12-12",
    time: "02:15 PM",
    isRead: false,
    actionLabel: "View Assigned Tasks",
    actionLink: "/audit/assigned-tasks",
  },
  {
    id: 3,
    title: "Audit Report Received",
    message:
      "Your audit report for the Document Completeness Audit has been successfully submitted and received by the Register Office.",
    type: "Report Received",
    referenceId: "RPT-2026-001",
    date: "2026-12-11",
    time: "11:45 AM",
    isRead: true,
    actionLabel: "View Completed Tasks",
    actionLink: "/audit/completed-tasks",
  },
  {
    id: 4,
    title: "Task Instruction Updated",
    message:
      "The Register Office has updated the instructions for your assigned audit task. Review the updated instructions before continuing your work.",
    type: "Instruction Updated",
    referenceId: "AUD-2026-003",
    date: "2026-12-10",
    time: "09:20 AM",
    isRead: false,
    actionLabel: "View Assigned Tasks",
    actionLink: "/audit/assigned-tasks",
  },
  {
    id: 5,
    title: "Temporary Access Expiry Reminder",
    message:
      "Your delegated audit access is approaching its expiry date. Access permissions will be automatically restricted after the authorized period ends.",
    type: "Access Reminder",
    referenceId: "DEL-2026-004",
    date: "2026-12-09",
    time: "04:00 PM",
    isRead: true,
    actionLabel: "View Account Settings",
    actionLink: "/audit/account-settings",
  },
  {
    id: 6,
    title: "Audit Observation Submitted",
    message:
      "Your observations regarding the assigned recruitment activity records have been successfully recorded.",
    type: "Observation Submitted",
    referenceId: "RPT-2026-002",
    date: "2026-12-08",
    time: "01:30 PM",
    isRead: true,
    actionLabel: "View Completed Tasks",
    actionLink: "/audit/completed-tasks",
  },
  {
    id: 7,
    title: "Audit Access Scope Updated",
    message:
      "The Register Office has updated the authorized scope of your delegated audit assignment. Please review your assigned task information.",
    type: "Access Updated",
    referenceId: "DEL-2026-005",
    date: "2026-12-07",
    time: "03:10 PM",
    isRead: false,
    actionLabel: "View Assigned Tasks",
    actionLink: "/audit/assigned-tasks",
  },
];

// Return JSX elements instead of dynamically creating React components.
const getNotificationIcon = (type) => {
  switch (type) {
    case "Task Assigned":
      return <FaClipboardList size={19} />;

    case "Deadline Reminder":
      return <FaClock size={19} />;

    case "Report Received":
      return <FaFileAlt size={19} />;

    case "Instruction Updated":
      return <FaEdit size={19} />;

    case "Access Reminder":
      return <FaExclamationCircle size={19} />;

    case "Observation Submitted":
      return <FaCheckDouble size={19} />;

    case "Access Updated":
      return <FaBell size={19} />;

    default:
      return <FaBell size={19} />;
  }
};

const getNotificationColor = (type) => {
  switch (type) {
    case "Task Assigned":
      return "bg-blue-100 text-blue-600";

    case "Deadline Reminder":
      return "bg-orange-100 text-orange-600";

    case "Report Received":
      return "bg-green-100 text-green-600";

    case "Instruction Updated":
      return "bg-purple-100 text-purple-600";

    case "Access Reminder":
      return "bg-red-100 text-red-600";

    case "Observation Submitted":
      return "bg-teal-100 text-teal-600";

    case "Access Updated":
      return "bg-indigo-100 text-indigo-600";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

const NotificationDetailsModal = ({
  notification,
  onClose,
  onMarkAsRead,
}) => {
  if (!notification) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-bold text-gray-800">
            Notification Details
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-500"
            aria-label="Close modal"
          >
            <FaTimes />
          </button>
        </div>

        <div className="overflow-y-auto p-5">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${getNotificationColor(
                notification.type
              )}`}
            >
              {getNotificationIcon(notification.type)}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-gray-800">
                {notification.title}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {notification.type}
              </p>
            </div>

            <span
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                notification.isRead
                  ? "bg-gray-100 text-gray-600"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {notification.isRead ? "Read" : "Unread"}
            </span>
          </div>

          <div className="mt-5 rounded-xl bg-gray-50 p-4">
            <p className="text-sm leading-7 text-gray-700">
              {notification.message}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-gray-500">
                Reference ID
              </p>
              <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                {notification.referenceId}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">
                Notification Type
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {notification.type}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">
                Date
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-gray-700">
                <FaCalendarAlt className="text-gray-400" />
                {notification.date}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">
                Time
              </p>
              <p className="mt-1 text-sm text-gray-700">
                {notification.time}
              </p>
            </div>
          </div>

          {!notification.isRead && (
            <button
              onClick={() => onMarkAsRead(notification.id)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              <FaCheck />
              Mark as Read
            </button>
          )}

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-800">
              Important Notice
            </p>
            <p className="mt-1 text-xs leading-6 text-amber-700">
              Audit access is limited to the tasks and records authorized by
              the Register Office. This notification does not grant additional
              permissions.
            </p>
          </div>
        </div>

        <div className="flex justify-end border-t border-gray-200 px-5 py-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-gray-800 px-5 py-2 text-sm font-semibold text-white transition hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const AuditNotifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNotification, setSelectedNotification] = useState(null);

  const totalNotifications = notifications.length;

  const unreadNotifications = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const readNotifications = totalNotifications - unreadNotifications;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesStatus =
        activeFilter === "All" ||
        (activeFilter === "Unread" && !notification.isRead) ||
        (activeFilter === "Read" && notification.isRead);

      const matchesType =
        typeFilter === "All Types" ||
        notification.type === typeFilter;

      const search = searchTerm.toLowerCase();

      const matchesSearch =
        notification.title.toLowerCase().includes(search) ||
        notification.message.toLowerCase().includes(search) ||
        notification.referenceId.toLowerCase().includes(search);

      return matchesStatus && matchesType && matchesSearch;
    });
  }, [notifications, activeFilter, typeFilter, searchTerm]);

  const handleMarkAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );

    setSelectedNotification((previous) =>
      previous && previous.id === id
        ? { ...previous, isRead: true }
        : previous
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );

    setSelectedNotification((previous) =>
      previous ? { ...previous, isRead: true } : null
    );
  };

  const handleOpenNotification = (notification) => {
    if (!notification.isRead) {
      handleMarkAsRead(notification.id);
      setSelectedNotification({
        ...notification,
        isRead: true,
      });
    } else {
      setSelectedNotification(notification);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Stay updated about your assigned audit tasks and activities.
          </p>
        </div>

        <button
          onClick={handleMarkAllAsRead}
          disabled={unreadNotifications === 0}
          className="flex items-center justify-center gap-2 self-start rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <FaCheckDouble />
          Mark All as Read
        </button>
      </div>

      {/* Demo Notice */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
        <p className="text-sm leading-6 text-blue-800">
          <span className="font-bold">Demo Mode:</span> Notifications are
          currently sample data. Read status will reset when the page reloads.
          Backend notification storage and user-specific read status will be
          implemented later.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Notifications
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-800">
                {totalNotifications}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <FaBell size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Unread Notifications
              </p>
              <h2 className="mt-2 text-2xl font-bold text-orange-600">
                {unreadNotifications}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <FaExclamationCircle size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Read Notifications
              </p>
              <h2 className="mt-2 text-2xl font-bold text-green-600">
                {readNotifications}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
              <FaCheckDouble size={21} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <FaFilter className="text-gray-500" />
          <h2 className="font-semibold text-gray-800">
            Filter Notifications
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search notifications..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={activeFilter}
            onChange={(event) => setActiveFilter(event.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Notifications</option>
            <option value="Unread">Unread Only</option>
            <option value="Read">Read Only</option>
          </select>

          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All Types">All Types</option>
            <option value="Task Assigned">Task Assigned</option>
            <option value="Deadline Reminder">Deadline Reminder</option>
            <option value="Report Received">Report Received</option>
            <option value="Instruction Updated">Instruction Updated</option>
            <option value="Access Reminder">Access Reminder</option>
            <option value="Observation Submitted">Observation Submitted</option>
            <option value="Access Updated">Access Updated</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["All", "Unread", "Read"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {filter}
              {filter === "Unread" && (
                <span className="ml-2">
                  ({unreadNotifications})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Notification List */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="font-bold text-gray-800">
              Recent Notifications
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Showing {filteredNotifications.length} of {totalNotifications} notifications
            </p>
          </div>
        </div>

        {filteredNotifications.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex flex-col gap-3 p-4 transition hover:bg-gray-50 sm:flex-row sm:items-start sm:p-5 ${
                  !notification.isRead ? "bg-blue-50/40" : ""
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getNotificationColor(
                    notification.type
                  )}`}
                >
                  {getNotificationIcon(notification.type)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-gray-800">
                      {notification.title}
                    </h3>

                    {!notification.isRead && (
                      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                        New
                      </span>
                    )}
                  </div>

                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-gray-600">
                    {notification.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <FaCalendarAlt />
                      {notification.date}
                    </span>

                    <span>{notification.time}</span>

                    <span className="break-all">
                      Ref: {notification.referenceId}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                  {!notification.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      title="Mark as read"
                      className="rounded-lg border border-green-200 p-2 text-green-600 transition hover:bg-green-50"
                    >
                      <FaCheck />
                    </button>
                  )}

                  <button
                    onClick={() => handleOpenNotification(notification)}
                    className="flex items-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                  >
                    <FaEye />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <FaBell size={23} />
            </div>
            <h3 className="mt-4 font-semibold text-gray-700">
              No Notifications Found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filter criteria.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setActiveFilter("All");
                setTypeFilter("All Types");
              }}
              className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Permission Notice */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-start gap-3">
          <FaExclamationCircle className="mt-0.5 shrink-0 text-amber-600" />
          <div>
            <h3 className="text-sm font-bold text-amber-800">
              Audit Access Restriction
            </h3>
            <p className="mt-1 text-xs leading-6 text-amber-700">
              Notifications provide information about your delegated audit
              assignments only. They do not allow you to approve payments,
              modify applicant information, change verification decisions,
              or access unauthorized records.
            </p>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <NotificationDetailsModal
        notification={selectedNotification}
        onClose={() => setSelectedNotification(null)}
        onMarkAsRead={handleMarkAsRead}
      />
    </div>
  );
};

export default AuditNotifications;
