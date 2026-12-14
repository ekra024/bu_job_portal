
import {
  FaInbox,
  FaClock,
  FaExclamationCircle,
  FaRedo,
  FaCheckCircle,
  FaTimesCircle,
  FaArrowRight,
  FaBell,
  FaClipboardCheck,
  FaFileAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Forwarded",
    value: 24,
    description: "Applications received",
    icon: FaInbox,
    color: "blue",
    link: "/department-office/forwarded-applications",
  },
  {
    title: "Awaiting Review",
    value: 8,
    description: "Waiting for verification",
    icon: FaClock,
    color: "amber",
    link: "/department-office/pending-reviews",
  },
  {
    title: "Reported Issues",
    value: 5,
    description: "Issues reported to applicants",
    icon: FaExclamationCircle,
    color: "red",
    link: "/department-office/reported-issues",
  },
  {
    title: "Resubmitted",
    value: 3,
    description: "Awaiting re-verification",
    icon: FaRedo,
    color: "purple",
    link: "/department-office/resubmitted-applications",
  },
  {
    title: "Approved",
    value: 6,
    description: "Successfully verified",
    icon: FaCheckCircle,
    color: "green",
    link: "/department-office/verified-applications",
  },
  {
    title: "Rejected",
    value: 2,
    description: "Department decision recorded",
    icon: FaTimesCircle,
    color: "gray",
    link: "/department-office/verified-applications",
  },
];

const activities = [
  {
    id: 1,
    title: "Application verified successfully",
    applicant: "Rahim Ahmed",
    applicationId: "APP-2026-001",
    time: "Today, 10:30 AM",
    status: "Approved",
    color: "green",
  },
  {
    id: 2,
    title: "Issue reported to applicant",
    applicant: "Nusrat Jahan",
    applicationId: "APP-2026-004",
    time: "Today, 09:15 AM",
    status: "Issue Reported",
    color: "red",
  },
  {
    id: 3,
    title: "Application forwarded by Register Office",
    applicant: "Sabbir Hossain",
    applicationId: "APP-2026-008",
    time: "Yesterday, 03:45 PM",
    status: "Pending Review",
    color: "amber",
  },
  {
    id: 4,
    title: "Corrected application resubmitted",
    applicant: "Fatema Akter",
    applicationId: "APP-2026-010",
    time: "Yesterday, 11:20 AM",
    status: "Resubmitted",
    color: "purple",
  },
];

const notifications = [
  {
    id: 1,
    title: "New applications forwarded",
    message: "3 new applications have been forwarded to your department.",
    time: "10 minutes ago",
    unread: true,
  },
  {
    id: 2,
    title: "Application resubmitted",
    message: "Fatema Akter has corrected and resubmitted an application.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    title: "Administrative update",
    message: "The Register Office has updated the recruitment review instructions.",
    time: "Yesterday",
    unread: false,
  },
];

const colorClasses = {
  blue: {
    icon: "bg-blue-100 text-blue-700",
    value: "text-blue-700",
  },
  amber: {
    icon: "bg-amber-100 text-amber-700",
    value: "text-amber-700",
  },
  red: {
    icon: "bg-red-100 text-red-700",
    value: "text-red-700",
  },
  purple: {
    icon: "bg-purple-100 text-purple-700",
    value: "text-purple-700",
  },
  green: {
    icon: "bg-green-100 text-green-700",
    value: "text-green-700",
  },
  gray: {
    icon: "bg-gray-100 text-gray-700",
    value: "text-gray-700",
  },
};

const statusClasses = {
  Approved: "bg-green-100 text-green-700",
  "Issue Reported": "bg-red-100 text-red-700",
  "Pending Review": "bg-amber-100 text-amber-700",
  Resubmitted: "bg-purple-100 text-purple-700",
};

const DepartmentOverview = () => {
  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor application reviews and departmental verification activities.
          </p>
        </div>

        <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-2">
          <p className="text-xs font-medium text-blue-600">
            Assigned Department
          </p>
          <p className="mt-1 text-sm font-semibold text-blue-800">
            Department of CSE
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;
          const colors = colorClasses[item.color];

          return (
            <Link
              key={item.title}
              to={item.link}
              className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {item.title}
                  </p>
                  <h2
                    className={`mt-3 text-3xl font-bold ${colors.value}`}
                  >
                    {item.value}
                  </h2>
                  <p className="mt-2 text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>

                <div className={`rounded-xl p-3 ${colors.icon}`}>
                  <Icon size={21} />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-blue-600">
                View details
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activities and Notifications */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent Activities */}
        <div className="rounded-xl border border-gray-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="font-semibold text-gray-800">
                Recent Review Activities
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Latest departmental application activities
              </p>
            </div>

            <FaClipboardCheck className="text-xl text-blue-600" />
          </div>

          <div className="divide-y divide-gray-100">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-gray-800">
                    {activity.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    {activity.applicant}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {activity.applicationId} · {activity.time}
                  </p>
                </div>

                <span
                  className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                    statusClasses[activity.status]
                  }`}
                >
                  {activity.status}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 p-4">
            <Link
              to="/department-office/audit-history"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              View Audit History
              <FaArrowRight />
            </Link>
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="font-semibold text-gray-800">Notifications</h2>
              <p className="mt-1 text-xs text-gray-500">
                Recent departmental updates
              </p>
            </div>

            <div className="relative">
              <FaBell className="text-xl text-blue-600" />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 ${
                  notification.unread ? "bg-blue-50/50" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-lg bg-blue-100 p-2 text-blue-600">
                    <FaFileAlt />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-gray-800">
                        {notification.title}
                      </h3>

                      {notification.unread && (
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                      )}
                    </div>

                    <p className="mt-1 text-xs leading-5 text-gray-600">
                      {notification.message}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                      {notification.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 p-4">
            <Link
              to="/department-office/notifications"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              View All Notifications
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>

      {/* Demo Data Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-xs leading-5 text-amber-800">
          <strong>Demo Data:</strong> The statistics, activities, and
          notifications shown here are sample data for UI development.
          Actual department-specific data will be loaded from the backend.
        </p>
      </div>
    </div>
  );
};

export default DepartmentOverview;
