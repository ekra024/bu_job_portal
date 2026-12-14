
import { useState } from "react";
import {
  FaBell,
  FaCheckCircle,
  FaCreditCard,
  FaExclamationCircle,
  FaFileAlt,
  FaCalendarAlt,
  FaClipboardCheck,
  FaCheckDouble,
  FaRegBell,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const initialNotifications = [
  {
    id: 1,
    title: "Application Submitted Successfully",
    message:
      "Your application for Assistant Professor at the Department of CSE has been submitted successfully.",
    type: "Application",
    date: "10 December 2026",
    time: "10:30 AM",
    read: false,
    link: "/applicant/my-applications/APP-2026-001",
    linkText: "View Application",
    icon: <FaFileAlt />,
    color: "blue",
  },
  {
    id: 2,
    title: "Payment Confirmation",
    message:
      "Your application fee payment has been recorded successfully.",
    type: "Payment",
    date: "09 December 2026",
    time: "02:15 PM",
    read: false,
    link: "/applicant/payment-history",
    linkText: "View Payment",
    icon: <FaCreditCard />,
    color: "green",
  },
  {
    id: 3,
    title: "Application Issue Reported",
    message:
      "A correction has been requested for your academic certificate. Please review the issue and submit the corrected document.",
    type: "Correction",
    date: "08 December 2026",
    time: "11:45 AM",
    read: true,
    link: "/applicant/application-correction/APP-2026-003",
    linkText: "Correct Application",
    icon: <FaExclamationCircle />,
    color: "red",
  },
  {
    id: 4,
    title: "Application Verification Update",
    message:
      "Your application verification process has been updated. Check your application tracking information.",
    type: "Verification",
    date: "07 December 2026",
    time: "09:00 AM",
    read: true,
    link: "/applicant/my-applications/APP-2026-002",
    linkText: "Track Application",
    icon: <FaClipboardCheck />,
    color: "purple",
  },
  {
    id: 5,
    title: "Examination Schedule Update",
    message:
      "An examination schedule may be published for your application. Please check the official information.",
    type: "Examination",
    date: "06 December 2026",
    time: "03:20 PM",
    read: true,
    link: "/applicant/admit-card",
    linkText: "View Admit Card",
    icon: <FaCalendarAlt />,
    color: "orange",
  },
];

const colorClasses = {
  blue: "bg-blue-100 text-blue-600",
  green: "bg-green-100 text-green-600",
  red: "bg-red-100 text-red-600",
  purple: "bg-purple-100 text-purple-600",
  orange: "bg-orange-100 text-orange-600",
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [activeFilter, setActiveFilter] = useState("All");

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (activeFilter === "Unread") return !notification.read;
    if (activeFilter === "Read") return notification.read;
    return true;
  });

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Stay updated with your application and recruitment activities.
          </p>
        </div>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="flex items-center justify-center gap-2 rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
        >
          <FaCheckDouble />
          Mark All as Read
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
              <FaBell />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Notifications</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {notifications.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-100 p-3 text-orange-600">
              <FaRegBell />
            </div>
            <div>
              <p className="text-sm text-gray-500">Unread</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {unreadCount}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-3 text-green-600">
              <FaCheckCircle />
            </div>
            <div>
              <p className="text-sm text-gray-500">Read</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {notifications.length - unreadCount}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {["All", "Unread", "Read"].map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter
                ? "bg-blue-600 text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            {filter}
            {filter === "Unread" && (
              <span className="ml-2">({unreadCount})</span>
            )}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filteredNotifications.map((notification) => (
          <div
            key={notification.id}
            className={`rounded-xl border p-4 transition sm:p-5 ${
              notification.read
                ? "border-gray-200 bg-white"
                : "border-blue-200 bg-blue-50/40"
            }`}
          >
            <div className="flex gap-3 sm:gap-4">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg ${
                  colorClasses[notification.color]
                }`}
              >
                {notification.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-800">
                        {notification.title}
                      </h3>

                      {!notification.read && (
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {notification.message}
                    </p>
                  </div>

                  <span className="shrink-0 text-xs text-gray-400">
                    {notification.type}
                  </span>
                </div>

                <div className="mt-3 flex flex-col justify-between gap-3 border-t border-gray-100 pt-3 sm:flex-row sm:items-center">
                  <p className="text-xs text-gray-400">
                    {notification.date} · {notification.time}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to={notification.link}
                      onClick={() => markAsRead(notification.id)}
                      className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                      {notification.linkText}
                    </Link>

                    {!notification.read && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                        className="text-sm font-medium text-gray-500 hover:text-gray-800"
                      >
                        Mark as Read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Empty State */}
        {filteredNotifications.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center">
            <FaBell className="mx-auto text-4xl text-gray-300" />
            <h3 className="mt-4 font-semibold text-gray-700">
              No Notifications Found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              {activeFilter === "Unread"
                ? "You have no unread notifications."
                : "There are no notifications in this category."}
            </p>
          </div>
        )}
      </div>

      {/* Demo Notice */}
      <p className="text-xs text-gray-400">
        Note: These are sample notifications for interface testing.
        Real notifications will be generated and stored through the backend.
      </p>
    </div>
  );
};

export default Notifications;
