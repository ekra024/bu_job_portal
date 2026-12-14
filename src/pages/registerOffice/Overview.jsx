
import {
  FaBriefcase,
  FaFileAlt,
  FaClock,
  FaCheckCircle,
  FaUsers,
  FaMoneyBillWave,
  FaClipboardCheck,
  FaCalendarAlt,

  FaBell,
} from "react-icons/fa";

const Overview = () => {
  // Demonstration statistics
  const stats = [
    {
      title: "Total Circulars",
      value: "08",
      description: "All recruitment circulars",
      icon: <FaBriefcase />,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Active Circulars",
      value: "03",
      description: "Currently accepting applications",
      icon: <FaClipboardCheck />,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Applications Received",
      value: "125",
      description: "Total submitted applications",
      icon: <FaFileAlt />,
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Awaiting Forwarding",
      value: "18",
      description: "Pending administrative action",
      icon: <FaClock />,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Department Review",
      value: "42",
      description: "Currently under review",
      icon: <FaUsers />,
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      title: "Verified Applications",
      value: "56",
      description: "Department verification completed",
      icon: <FaCheckCircle />,
      color: "bg-teal-100 text-teal-700",
    },
  ];

  const activities = [
    {
      title: "New application received",
      description: "An application was submitted for Assistant Professor - CSE.",
      time: "10 minutes ago",
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Application forwarded",
      description: "An application was forwarded to the Mathematics Department.",
      time: "1 hour ago",
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Department verification completed",
      description: "A forwarded application has been verified.",
      time: "3 hours ago",
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "New recruitment circular",
      description: "A recruitment circular is awaiting administrative review.",
      time: "Yesterday",
      color: "bg-amber-100 text-amber-700",
    },
  ];

  const notifications = [
    {
      title: "Applications awaiting forwarding",
      description: "18 applications require forwarding to their respective departments.",
      type: "Action Required",
    },
    {
      title: "Department verification pending",
      description: "42 applications are currently under departmental review.",
      type: "Information",
    },
    {
      title: "Upcoming selection events",
      description: "Review upcoming examination and interview schedules.",
      type: "Reminder",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="p-4 sm:p-6 lg:p-8">

        {/* Page Header */}
        <section className="mb-7">
          <p className="text-sm font-medium text-blue-700">
            Register Office
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-800 sm:text-3xl">
            Dashboard Overview
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Monitor recruitment activities, applications and administrative
            progress from one place.
          </p>
        </section>

        {/* Welcome Banner */}
        <section className="mb-8 rounded-2xl bg-linear-to-r from-blue-900 to-blue-700 p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">
            Welcome to Register Office Dashboard
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
            Manage recruitment operations, monitor application progress
            and coordinate departmental verification through the
            centralized recruitment management system.
          </p>
        </section>

        {/* Statistics */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Recruitment Statistics
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Overview of the recruitment process.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <div className={`rounded-lg p-3 ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>

                <h3 className="mt-4 text-3xl font-bold text-slate-800">
                  {stat.value}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment and Selection Summary */}
        <section className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Payment Summary */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-3 text-green-700">
                <FaMoneyBillWave className="text-xl" />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Payment Summary
                </h2>
                <p className="text-xs text-slate-500">
                  Circulars where application fees apply
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Total Payments</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-800">
                  85
                </h3>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Pending Verification</p>
                <h3 className="mt-2 text-2xl font-bold text-amber-600">
                  07
                </h3>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              Demonstration payment data. Actual payment records will be
              retrieved from the database.
            </p>
          </div>

          {/* Selection Summary */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-3 text-purple-700">
                <FaCalendarAlt className="text-xl" />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Selection Activities
                </h2>
                <p className="text-xs text-slate-500">
                  Shortlisting and upcoming events
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Shortlisted Applicants</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-800">
                  24
                </h3>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Upcoming Events</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-800">
                  03
                </h3>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              Demonstration selection data. Actual events and shortlisted
              applicants will be connected later.
            </p>
          </div>
        </section>

        {/* Recent Activities and Notifications */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

          {/* Recent Activities */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5">
              <h2 className="font-bold text-slate-800">
                Recent Administrative Activities
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Latest activities across recruitment operations
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {activities.map((activity, index) => (
                <div key={index} className="flex gap-3 p-5">
                  <div className={`mt-1 h-fit rounded-lg p-2 ${activity.color}`}>
                    <FaFileAlt />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {activity.description}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 p-5">
              <div className="rounded-lg bg-blue-100 p-2.5 text-blue-700">
                <FaBell />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Important Notifications
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Items that may require administrative attention
                </p>
              </div>
            </div>

            <div className="space-y-4 p-5">
              {notifications.map((notification, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-slate-100 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {notification.title}
                    </h3>

                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                      {notification.type}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {notification.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <FaBell className="mt-0.5 shrink-0 text-blue-700" />

          <p className="text-xs leading-5 text-blue-800">
            This dashboard currently displays demonstration data.
            Statistics, activities, payment summaries and notifications
            will be connected to actual system records during backend
            integration.
          </p>
        </div>

      </main>
    </div>
  );
};

export default Overview;
