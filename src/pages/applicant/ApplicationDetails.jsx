
import { useParams, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaExclamationCircle,
  FaFileAlt,
  FaCalendarAlt,
  FaBell,
  FaCreditCard,
  FaInfoCircle,
} from "react-icons/fa";

const sampleApplicationDetails = {
  "APP-2026-001": {
    id: "APP-2026-001",
    position: "Assistant Professor",
    department: "Department of Computer Science and Engineering",
    designation: "Assistant Professor",
    submissionDate: "10 Nov 2026",
    status: "Under Review",
    payment: {
      required: false,
      amount: 0,
      status: "Not Required",
      transactionId: null,
    },
    notification: {
      title: "Application Under Review",
      message:
        "Your application has been forwarded to the relevant Department Office for verification.",
    },
    issue: null,
    exam: null,
    interview: null,
    history: [
      {
        title: "Application Submitted",
        date: "10 Nov 2026",
        description: "Your application was successfully submitted.",
        completed: true,
      },
      {
        title: "Forwarded to Department",
        date: "11 Nov 2026",
        description:
          "Register Office forwarded your application to the relevant department.",
        completed: true,
      },
      {
        title: "Under Department Review",
        date: "12 Nov 2026",
        description:
          "The Department Office is reviewing your application.",
        completed: true,
      },
    ],
  },

  "APP-2026-002": {
    id: "APP-2026-002",
    position: "Lecturer",
    department: "Department of Mathematics",
    designation: "Lecturer",
    submissionDate: "05 Nov 2026",
    status: "Verified",
    payment: {
      required: true,
      amount: 500,
      status: "Paid",
      transactionId: "TXN-DEMO-2026002",
    },
    notification: {
      title: "Application Verified",
      message:
        "Your application has been verified by the relevant Department Office.",
    },
    issue: null,
    exam: null,
    interview: null,
    history: [
      {
        title: "Application Submitted",
        date: "05 Nov 2026",
        description: "Your application was successfully submitted.",
        completed: true,
      },
      {
        title: "Forwarded to Department",
        date: "06 Nov 2026",
        description: "Register Office forwarded your application.",
        completed: true,
      },
      {
        title: "Under Department Review",
        date: "07 Nov 2026",
        description: "The Department Office reviewed your application.",
        completed: true,
      },
      {
        title: "Application Verified",
        date: "09 Nov 2026",
        description: "Your submitted information has been verified.",
        completed: true,
      },
    ],
  },

  "APP-2026-003": {
    id: "APP-2026-003",
    position: "Office Assistant",
    department: "Administrative Office",
    designation: "Office Assistant",
    submissionDate: "01 Nov 2026",
    status: "Issue Reported",
    payment: {
      required: false,
      amount: 0,
      status: "Not Required",
      transactionId: null,
    },
    notification: {
      title: "Correction Required",
      message:
        "The Department Office has reported an issue with your submitted application.",
    },
    issue: {
      description:
        "The uploaded academic certificate is unclear and cannot be verified.",
      field: "Academic Certificate",
      instruction:
        "Upload a clear and readable copy of the required academic certificate.",
    },
    exam: null,
    interview: null,
    history: [
      {
        title: "Application Submitted",
        date: "01 Nov 2026",
        description: "Your application was successfully submitted.",
        completed: true,
      },
      {
        title: "Forwarded to Department",
        date: "02 Nov 2026",
        description: "Register Office forwarded your application.",
        completed: true,
      },
      {
        title: "Issue Reported",
        date: "04 Nov 2026",
        description:
          "The Department Office requested a correction to your document.",
        completed: true,
      },
    ],
  },
};

const ApplicationDetails = () => {
  const { applicationId } = useParams();

  const application = sampleApplicationDetails[applicationId];

  const statusStyles = {
    Submitted: "bg-blue-100 text-blue-700",
    Forwarded: "bg-indigo-100 text-indigo-700",
    "Under Review": "bg-amber-100 text-amber-700",
    "Issue Reported": "bg-red-100 text-red-700",
    Resubmitted: "bg-purple-100 text-purple-700",
    Verified: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
    Shortlisted: "bg-teal-100 text-teal-700",
    "Exam Scheduled": "bg-indigo-100 text-indigo-700",
    "Interview Scheduled": "bg-indigo-100 text-indigo-700",
    Selected: "bg-green-100 text-green-700",
    "Not Selected": "bg-slate-100 text-slate-700",
  };

  if (!application) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 p-5">
        <div className="max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <FaFileAlt className="mx-auto text-4xl text-slate-300" />
          <h2 className="mt-4 text-xl font-bold text-slate-800">
            Application Not Found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            The requested application could not be found.
          </p>
          <Link
            to="/applicant/my-applications"
            className="mt-5 inline-flex rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Back to My Applications
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Back Navigation */}
        <Link
          to="/applicant/my-applications"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          <FaArrowLeft />
          Back to My Applications
        </Link>

        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="text-sm text-slate-500">Application Details</p>
            <h1 className="mt-2 text-2xl font-bold text-slate-800">
              {application.position}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {application.department}
            </p>
            <p className="mt-2 text-xs font-medium text-slate-500">
              Application No: {application.id}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
              statusStyles[application.status] ||
              "bg-slate-100 text-slate-700"
            }`}
          >
            {application.status}
          </span>
        </div>

        {/* Application Information */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-5 font-bold text-slate-800">
            Application Information
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-500">Position</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                {application.designation}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Department</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                {application.department}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Submission Date</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                {application.submissionDate}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Application Number</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                {application.id}
              </p>
            </div>
          </div>
        </section>

        {/* Progress Timeline */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-6 font-bold text-slate-800">
            Application Progress
          </h2>

          <div className="space-y-6">
            {application.history.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <FaCheckCircle />
                  </div>

                  {index !== application.history.length - 1 && (
                    <div className="mt-2 min-h-10 w-0.5 flex-1 bg-green-200" />
                  )}
                </div>

                <div className="pb-3">
                  <h3 className="font-semibold text-slate-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.date}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Issue Report */}
        {application.issue && (
          <section className="mb-6 rounded-xl border border-red-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 text-red-700">
              <FaExclamationCircle />
              <h2 className="font-bold">Correction Required</h2>
            </div>

            <div className="mt-4 rounded-lg bg-red-50 p-4">
              <p className="text-xs font-semibold uppercase text-red-700">
                Reported Issue
              </p>
              <p className="mt-2 text-sm leading-6 text-red-800">
                {application.issue.description}
              </p>

              <p className="mt-4 text-xs font-semibold uppercase text-red-700">
                Information / Document
              </p>
              <p className="mt-1 text-sm text-red-800">
                {application.issue.field}
              </p>

              <p className="mt-4 text-xs font-semibold uppercase text-red-700">
                Correction Instructions
              </p>
              <p className="mt-1 text-sm leading-6 text-red-800">
                {application.issue.instruction}
              </p>
            </div>

            <Link
              to={`/applicant/application-correction/${application.id}`}
              className="mt-4 inline-flex rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Review Correction Instructions
            </Link>
          </section>
        )}

        {/* Notification */}
        <section className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-center gap-2 text-blue-800">
            <FaBell />
            <h2 className="font-bold">Latest Notification</h2>
          </div>

          <h3 className="mt-3 text-sm font-semibold text-blue-900">
            {application.notification.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-blue-800">
            {application.notification.message}
          </p>
        </section>

        {/* Payment Information */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <FaCreditCard className="text-blue-700" />
            <h2 className="font-bold text-slate-800">
              Payment Information
            </h2>
          </div>

          {application.payment.required ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-500">Application Fee</p>
                <p className="mt-1 font-semibold text-slate-800">
                  ৳ {application.payment.amount}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Payment Status</p>
                <p className="mt-1 font-semibold text-green-700">
                  {application.payment.status}
                </p>
              </div>

              <div className="sm:col-span-2">
                <p className="text-xs text-slate-500">Transaction Reference</p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {application.payment.transactionId || "Not available"}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No application fee is required for this circular.
            </p>
          )}
        </section>

        {/* Exam / Interview */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <FaCalendarAlt className="text-blue-700" />
            <h2 className="font-bold text-slate-800">
              Examination / Interview Information
            </h2>
          </div>

          {application.exam || application.interview ? (
            <div className="space-y-4">
              {application.exam && (
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Examination
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {application.exam}
                  </p>
                </div>
              )}

              {application.interview && (
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Interview
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {application.interview}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No examination or interview schedule is available at this time.
            </p>
          )}
        </section>

        {/* Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <FaInfoCircle className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            This page currently displays demonstration data. Actual status
            history, notifications, payment records and examination
            information will be retrieved from the backend. Status history
            must remain consistent with the system audit records.
          </p>
        </div>

      </div>
    </div>
  );
};

export default ApplicationDetails;
