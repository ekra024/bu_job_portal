
import {
  FaTasks,
  FaClock,
  FaCheckCircle,
  FaHourglassHalf,

  FaShieldAlt,
  FaCalendarAlt,
  FaArrowRight,
  FaInfoCircle,
  FaFileAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const auditStats = [
  {
    title: "Total Assigned Tasks",
    value: "08",
    description: "Tasks assigned to you",
    icon: FaTasks,
    color: "blue",
  },
  {
    title: "Pending Tasks",
    value: "03",
    description: "Waiting to be started",
    icon: FaClock,
    color: "amber",
  },
  {
    title: "In Progress",
    value: "02",
    description: "Currently under review",
    icon: FaHourglassHalf,
    color: "purple",
  },
  {
    title: "Completed Tasks",
    value: "03",
    description: "Successfully completed",
    icon: FaCheckCircle,
    color: "green",
  },
];

const activities = [
  {
    id: 1,
    title: "Application Document Review",
    description: "Document verification task assigned to you.",
    date: "12 Dec 2026",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Recruitment Record Inspection",
    description: "Assigned records are waiting for your review.",
    date: "11 Dec 2026",
    status: "Pending",
  },
  {
    id: 3,
    title: "Circular Information Audit",
    description: "The assigned audit task has been completed.",
    date: "10 Dec 2026",
    status: "Completed",
  },
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-green-50 text-green-700",
};

const AuditOverview = () => {
  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your assigned audit tasks and activities.
          </p>
        </div>

        <Link
          to="/audit/assigned-tasks"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          View Assigned Tasks
          <FaArrowRight />
        </Link>
      </div>

      {/* Demo Notice */}
      <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <FaInfoCircle className="mt-0.5 shrink-0 text-blue-600" />
        <div>
          <h3 className="text-sm font-semibold text-blue-800">
            Demonstration Data
          </h3>
          <p className="mt-1 text-sm leading-6 text-blue-700">
            The information displayed on this dashboard is sample data.
            Actual assigned tasks and access permissions will be loaded
            from the backend after integration.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {auditStats.map((stat) => {
          const Icon = stat.icon;

          const colorStyles = {
            blue: "bg-blue-100 text-blue-700",
            amber: "bg-amber-100 text-amber-700",
            purple: "bg-purple-100 text-purple-700",
            green: "bg-green-100 text-green-700",
          };

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold text-slate-800">
                    {stat.value}
                  </h3>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorStyles[stat.color]}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Scope and Access Information */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <FaShieldAlt size={20} />
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                Assigned Access Scope
              </h3>
              <p className="text-xs text-slate-500">
                Your currently authorized working area
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Assigned By</span>
              <span className="text-sm font-semibold text-slate-800">
                Register Office
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Assigned Module</span>
              <span className="text-sm font-semibold text-slate-800">
                Application Document Review
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Department Scope</span>
              <span className="text-sm font-semibold text-slate-800">
                Department of CSE
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">Access Status</span>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                Active
              </span>
            </div>
          </div>

          <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">
            You can only access records and perform actions within the
            scope assigned by the Register Office.
          </p>
        </div>

        {/* Assignment Information */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
              <FaCalendarAlt size={20} />
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                Assignment Information
              </h3>
              <p className="text-xs text-slate-500">
                Details of your temporary delegation
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Assignment ID</span>
              <span className="text-sm font-semibold text-slate-800">
                AUD-DEMO-001
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Start Date</span>
              <span className="text-sm font-semibold text-slate-800">
                01 Dec 2026
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <span className="text-sm text-slate-500">Expiry Date</span>
              <span className="text-sm font-semibold text-slate-800">
                31 Dec 2026
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">Assignment Status</span>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                Active
              </span>
            </div>
          </div>

          <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
            Your temporary access will remain valid only within the
            authorized assignment period. The Register Office can revoke
            access according to its authority.
          </p>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-slate-800">
              Recent Audit Activities
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              A summary of your latest assigned activities
            </p>
          </div>

          <Link
            to="/audit/completed-tasks"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            View Completed Tasks
            <FaArrowRight size={12} />
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <FaFileAlt />
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-slate-800">
                    {activity.title}
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {activity.description}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {activity.date}
                  </p>
                </div>
              </div>

              <span
                className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[activity.status]}`}
              >
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Permission Reminder */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <FaShieldAlt className="mt-1 shrink-0 text-amber-700" />
          <div>
            <h3 className="font-semibold text-amber-900">
              Audit Role Responsibilities and Restrictions
            </h3>

            <ul className="mt-3 space-y-2 text-sm leading-6 text-amber-800">
              <li>
                • Review only the records and modules assigned to you.
              </li>
              <li>
                • Do not modify or delete historical audit records.
              </li>
              <li>
                • Do not change applicant-submitted information.
              </li>
              <li>
                • Do not make final recruitment decisions without explicit
                authorization.
              </li>
              <li>
                • Record your permitted audit activities accurately.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditOverview;
