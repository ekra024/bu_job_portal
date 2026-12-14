import {
  FaBriefcase,
  FaFileAlt,
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaArrowRight,
  FaUserCheck,
  FaClipboardCheck,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const ApplicantDashboard = () => {
  const stats = [
    {
      title: "Available Jobs",
      value: "12",
      icon: <FaBriefcase />,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Total Applications",
      value: "05",
      icon: <FaFileAlt />,
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Under Review",
      value: "02",
      icon: <FaClock />,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Completed",
      value: "03",
      icon: <FaCheckCircle />,
      color: "bg-green-100 text-green-700",
    },
  ];

  const applications = [
    {
      position: "Assistant Professor",
      department: "Department of Computer Science and Engineering",
      date: "10 Nov 2026",
      status: "Under Review",
      statusStyle: "bg-amber-100 text-amber-700",
    },
    {
      position: "Lecturer",
      department: "Department of Mathematics",
      date: "05 Nov 2026",
      status: "Verified",
      statusStyle: "bg-green-100 text-green-700",
    },
    {
      position: "Office Assistant",
      department: "Administrative Office",
      date: "01 Nov 2026",
      status: "Correction Required",
      statusStyle: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 ">
      {/* Main Content */}
      <div className="min-h-screen">
        {/* Dashboard Body */}
        <main className="p-5 sm:p-8">
          {/* Welcome */}
          <section className="mb-8 rounded-2xl bg-linear-to-r from-blue-900 to-blue-700 p-6 text-white sm:p-8">
            <p className="mb-2 text-sm text-blue-200">Applicant Dashboard</p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Welcome Back, Applicant!
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
              Manage your profile, explore available job opportunities and keep
              track of your applications from one place.
            </p>

            <Link
              to="/"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
            >
              Explore Jobs <FaArrowRight />
            </Link>
          </section>

          {/* Statistics */}
          <section className="mb-8">
            <h2 className="mb-4 text-lg font-bold text-slate-800">Overview</h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <div className={`rounded-lg p-3 ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>

                  <h3 className="mt-4 text-3xl font-bold text-slate-800">
                    {stat.value}
                  </h3>
                </div>
              ))}
            </div>
          </section>

          {/* Profile Completion */}
          {/* Profile Completion & Eligibility Checker */}
          <section className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Profile Completion */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <FaClipboardCheck className="text-xl text-blue-700" />
                    <h2 className="font-bold text-slate-800">
                      Profile Completeness
                    </h2>
                  </div>

                  <p className="text-sm leading-6 text-slate-500">
                    Check your profile completion status and identify missing
                    information before applying.
                  </p>
                </div>

                <span className="shrink-0 text-lg font-bold text-blue-700">
                  75%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-3/4 rounded-full bg-blue-700" />
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Demonstration progress — actual completion will be calculated
                from your saved profile information.
              </p>

              <Link
                to="/applicant/profile-completeness"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                View Completeness <FaArrowRight />
              </Link>
            </div>

            {/* Eligibility Checker */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <FaUserCheck className="text-xl text-purple-700" />
                <h2 className="font-bold text-slate-800">
                  Smart Eligibility Checker
                </h2>
              </div>

              <p className="text-sm leading-6 text-slate-500">
                Check whether your profile information matches the eligibility
                requirements of a recruitment circular before submitting your
                application.
              </p>

              <div className="mt-4 rounded-lg bg-purple-50 p-3">
                <p className="text-xs leading-5 text-purple-800">
                  Select a recruitment circular to review your eligibility
                  criteria. Missing information may prevent some criteria from
                  being evaluated.
                </p>
              </div>

              <Link
                to="/applicant/eligibility-checker"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-purple-50 px-4 py-2.5 text-sm font-semibold text-purple-700 transition hover:bg-purple-100"
              >
                Check Eligibility <FaArrowRight />
              </Link>
            </div>
          </section>

          {/* Recent Applications */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 sm:px-6">
              <div>
                <h2 className="font-bold text-slate-800">
                  Recent Applications
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Overview of your recent job applications
                </p>
              </div>

              <button className="text-sm font-semibold text-blue-700 hover:underline">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-162.5 text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Position</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Applied Date</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {applications.map((application) => (
                    <tr
                      key={application.position}
                      className="hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 font-semibold text-slate-700">
                        {application.position}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {application.department}
                      </td>

                      <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                        {application.date}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${application.statusStyle}`}
                        >
                          {application.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Notice */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <FaExclamationCircle className="mt-0.5 shrink-0 text-blue-700" />
            <p className="text-xs leading-5 text-blue-800">
              This dashboard currently displays demonstration data. Real
              applicant information and application statuses will be connected
              after backend integration.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ApplicantDashboard;
