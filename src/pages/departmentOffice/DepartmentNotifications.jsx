
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBell,
  FaFileAlt,
  FaUserCheck,
  FaBullhorn,
  FaCheck,
  FaCheckDouble,
  FaSearch,
  FaRegClock,
  FaArrowRight,
  FaInbox,
} from "react-icons/fa";

const initialNotifications = [
  {
    id: 1,
    title: "New Application Forwarded",
    message:
      "A new Lecturer application has been forwarded to the Department of CSE for verification.",
    type: "Forwarded Application",
    applicationId: "APP-2026-009",
    date: "2026-12-13",
    time: "10:30 AM",
    read: false,
    link: "/department-office/forwarded-applications",
  },
  {
    id: 2,
    title: "Application Resubmitted",
    message:
      "Rahim Ahmed has submitted corrected information for the reported application issue.",
    type: "Resubmission",
    applicationId: "APP-2026-001",
    date: "2026-12-13",
    time: "09:45 AM",
    read: false,
    link: "/department-office/reverification/APP-2026-001",
  },
  {
    id: 3,
    title: "Administrative Update",
    message:
      "Register Office has updated the departmental application verification guidelines.",
    type: "Administrative Update",
    applicationId: null,
    date: "2026-12-12",
    time: "03:15 PM",
    read: true,
    link: "/department-office",
  },
  {
    id: 4,
    title: "New Application Forwarded",
    message:
      "A new application for the Lecturer position has been forwarded for departmental review.",
    type: "Forwarded Application",
    applicationId: "APP-2026-008",
    date: "2026-12-12",
    time: "11:20 AM",
    read: true,
    link: "/department-office/forwarded-applications",
  },
  {
    id: 5,
    title: "Application Resubmitted",
    message:
      "An applicant has submitted the requested correction and the application is awaiting re-verification.",
    type: "Resubmission",
    applicationId: "APP-2026-001",
    date: "2026-12-11",
    time: "02:00 PM",
    read: true,
    link: "/department-office/reverification/APP-2026-001",
  },
];

const notificationTypes = [
  "All Types",
  "Forwarded Application",
  "Resubmission",
  "Administrative Update",
];

const DepartmentNotifications = () => {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );
  const [activeFilter, setActiveFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [search, setSearch] = useState("");

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const readCount = notifications.length - unreadCount;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesStatus =
        activeFilter === "All" ||
        (activeFilter === "Unread" && !notification.read) ||
        (activeFilter === "Read" && notification.read);

      const matchesType =
        typeFilter === "All Types" ||
        notification.type === typeFilter;

      const searchText = search.toLowerCase();

      const matchesSearch =
        notification.title.toLowerCase().includes(searchText) ||
        notification.message.toLowerCase().includes(searchText) ||
        (notification.applicationId || "")
          .toLowerCase()
          .includes(searchText);

      return matchesStatus && matchesType && matchesSearch;
    });
  }, [notifications, activeFilter, typeFilter, search]);

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "Forwarded Application":
        return <FaFileAlt />;
      case "Resubmission":
        return <FaUserCheck />;
      case "Administrative Update":
        return <FaBullhorn />;
      default:
        return <FaBell />;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "Forwarded Application":
        return "bg-blue-100 text-blue-700";
      case "Resubmission":
        return "bg-amber-100 text-amber-700";
      case "Administrative Update":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Stay updated with departmental application activities and
            administrative announcements.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
          >
            <FaCheckDouble />
            Mark All as Read
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Notifications</p>
            <FaBell className="text-xl text-blue-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {notifications.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Unread Notifications</p>
            <FaInbox className="text-xl text-amber-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {unreadCount}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Read Notifications</p>
            <FaCheckCircleIcon />
            <h2 className="mt-3 text-2xl font-bold text-gray-800">
              {readCount}
            </h2>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notifications or application ID..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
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
                  {filter === "Unread" && unreadCount > 0 && (
                    <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:w-auto"
            >
              {notificationTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Notifications
          </h2>
          <span className="text-sm text-gray-500">
            {filteredNotifications.length} found
          </span>
        </div>

        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`rounded-xl border p-4 shadow-sm transition sm:p-5 ${
                notification.read
                  ? "border-gray-200 bg-white"
                  : "border-blue-200 bg-blue-50/50"
              }`}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg ${getNotificationColor(
                    notification.type
                  )}`}
                >
                  {getNotificationIcon(notification.type)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-gray-800">
                          {notification.title}
                        </h3>

                        {!notification.read && (
                          <span className="h-2 w-2 rounded-full bg-blue-600" />
                        )}
                      </div>

                      <span
                        className={`mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-medium ${getNotificationColor(
                          notification.type
                        )}`}
                      >
                        {notification.type}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 text-xs text-gray-500">
                      <FaRegClock />
                      {notification.date} · {notification.time}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {notification.message}
                  </p>

                  {notification.applicationId && (
                    <p className="mt-2 text-xs font-medium text-gray-500">
                      Application ID: {notification.applicationId}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-gray-200/70 pt-3">
                    <Link
                      to={notification.link}
                      onClick={() =>
                        handleNotificationClick(notification)
                      }
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                      View Details
                      <FaArrowRight className="text-xs" />
                    </Link>

                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-700"
                      >
                        <FaCheck />
                        Mark as Read
                      </button>
                    )}

                    {notification.read && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700">
                        <FaCheck />
                        Read
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center shadow-sm">
            <FaInbox className="mx-auto text-4xl text-gray-300" />
            <h3 className="mt-3 font-semibold text-gray-700">
              No Notifications Found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        <strong>Demo Notice:</strong> Notifications currently use local
        sample data. In the backend, notifications must be generated
        based on department assignments and relevant application events.
      </div>
    </div>
  );
};

function FaCheckCircleIcon() {
  return <FaCheckDouble className="text-xl text-green-600" />;
}

export default DepartmentNotifications;
