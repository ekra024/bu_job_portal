
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaExclamationTriangle,
  FaFileAlt,
  FaClock,
  FaUser,
  FaHistory,
} from "react-icons/fa";

const sampleResubmissions = [
  {
    id: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    circular: "Lecturer - Department of CSE",
    department: "Department of CSE",
    resubmittedDate: "12 December 2026",
    previousIssue: {
      category: "Invalid Document",
      description:
        "The uploaded Bachelor's certificate is unclear. Please upload a clear and readable copy of the original certificate.",
      relatedDocument: "Bachelor's Certificate",
      reportedBy: "Department Office User",
      reportedDate: "08 December 2026",
    },
    correction: {
      description:
        "The applicant uploaded a new, clear copy of the Bachelor's certificate.",
      correctedFields: [
        {
          field: "Bachelor's Certificate",
          previous: "Unclear document",
          updated: "New readable document uploaded",
        },
        {
          field: "Correction Status",
          previous: "Correction Required",
          updated: "Resubmitted for verification",
        },
      ],
      documents: [
        {
          name: "Updated Bachelor's Certificate",
          type: "PDF Document",
          status: "Uploaded",
        },
      ],
    },
    history: [
      {
        action: "Application Forwarded",
        date: "05 December 2026",
        user: "Register Office",
      },
      {
        action: "Issue Reported",
        date: "08 December 2026",
        user: "Department Office User",
      },
      {
        action: "Correction Submitted",
        date: "12 December 2026",
        user: "Rahim Ahmed",
      },
    ],
  },
];

const ReverificationDetails = () => {
  const { id } = useParams();

  const application = sampleResubmissions.find(
    (item) => item.id === id
  );

  const [decision, setDecision] = useState("Pending Re-verification");
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [issueDescription, setIssueDescription] = useState("");
  const [issueCategory, setIssueCategory] = useState("");
  const [decisionHistory, setDecisionHistory] = useState([]);

  if (!application) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <FaFileAlt className="mx-auto text-4xl text-gray-300" />
        <h2 className="mt-4 text-xl font-bold text-gray-800">
          Application Not Found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          This resubmitted application is not available in the demo data.
        </p>
        <Link
          to="/department-office/resubmitted-applications"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <FaArrowLeft />
          Back to Resubmitted Applications
        </Link>
      </div>
    );
  }

  const handleVerify = () => {
    const confirmed = window.confirm(
      "Are you sure the applicant's corrections are acceptable?"
    );

    if (!confirmed) return;

    const record = {
      action: "Re-verification Completed",
      user: "Department Office User (Demo)",
      date: new Date().toLocaleString(),
    };

    setDecision("Verified After Correction");
    setDecisionHistory((previous) => [...previous, record]);
  };

  const handleReportIssue = (e) => {
    e.preventDefault();

    if (!issueCategory || !issueDescription.trim()) return;

    const record = {
      action: "Additional Issue Reported",
      category: issueCategory,
      description: issueDescription,
      user: "Department Office User (Demo)",
      date: new Date().toLocaleString(),
    };

    setDecision("Additional Issue Reported");
    setDecisionHistory((previous) => [...previous, record]);
    setShowIssueForm(false);
    setIssueCategory("");
    setIssueDescription("");
  };

  const statusClass =
    decision === "Verified After Correction"
      ? "bg-green-100 text-green-700"
      : decision === "Additional Issue Reported"
      ? "bg-amber-100 text-amber-700"
      : "bg-blue-100 text-blue-700";

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/department-office/resubmitted-applications"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <FaArrowLeft />
            Back to Resubmitted Applications
          </Link>

          <h1 className="text-2xl font-bold text-gray-800">
            Re-verification Details
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review the applicant's corrections and make a new decision.
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-2 text-xs font-semibold ${statusClass}`}
        >
          {decision}
        </span>
      </div>

      {/* Application Information */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="font-bold text-gray-800">
          Application Information
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs text-gray-500">Application Number</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {application.id}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Applicant Name</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {application.applicantName}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Circular / Position</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {application.circular}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Department</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {application.department}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Resubmission Date</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {application.resubmittedDate}
            </p>
          </div>
        </div>
      </div>

      {/* Previous Issue */}
      <div className="rounded-xl border border-amber-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <FaExclamationTriangle className="text-amber-600" />
          <h2 className="font-bold text-gray-800">
            Previously Reported Issue
          </h2>
        </div>

        <div className="mt-4 space-y-3 text-sm">
          <p>
            <span className="font-semibold text-gray-700">
              Issue Category:
            </span>{" "}
            {application.previousIssue.category}
          </p>

          <p className="leading-6 text-gray-600">
            <span className="font-semibold text-gray-700">
              Description:
            </span>{" "}
            {application.previousIssue.description}
          </p>

          <p>
            <span className="font-semibold text-gray-700">
              Related Document:
            </span>{" "}
            {application.previousIssue.relatedDocument}
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-gray-100 pt-3 text-xs text-gray-500">
            <span className="flex items-center gap-2">
              <FaUser />
              {application.previousIssue.reportedBy}
            </span>
            <span className="flex items-center gap-2">
              <FaClock />
              {application.previousIssue.reportedDate}
            </span>
          </div>
        </div>
      </div>

      {/* Applicant Correction */}
      <div className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <FaCheckCircle className="text-green-600" />
          <h2 className="font-bold text-gray-800">
            Applicant's Correction
          </h2>
        </div>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          {application.correction.description}
        </p>

        <h3 className="mt-5 text-sm font-semibold text-gray-800">
          Updated Information
        </h3>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-137.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3 font-semibold">Field</th>
                <th className="p-3 font-semibold">Previous Information</th>
                <th className="p-3 font-semibold">Updated Information</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {application.correction.correctedFields.map(
                (field, index) => (
                  <tr key={index}>
                    <td className="p-3 font-medium text-gray-800">
                      {field.field}
                    </td>
                    <td className="p-3 text-gray-500">
                      {field.previous}
                    </td>
                    <td className="p-3 font-medium text-green-700">
                      {field.updated}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-sm font-semibold text-gray-800">
          Updated Documents
        </h3>

        <div className="mt-3 space-y-3">
          {application.correction.documents.map((document, index) => (
            <div
              key={index}
              className="flex flex-col gap-2 rounded-lg border border-gray-200 p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <FaFileAlt className="text-xl text-blue-600" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {document.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {document.type}
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                {document.status}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-4 rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-800">
          Demo mode: Document preview is not connected yet. Actual
          document access will be implemented through secure backend
          storage and authorization.
        </p>
      </div>

      {/* Decision */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="font-bold text-gray-800">
          Re-verification Decision
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Check the updated information and documents before making a decision.
        </p>

        {decision === "Pending Re-verification" && (
          <>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleVerify}
                className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                <FaCheckCircle />
                Verify Again
              </button>

              <button
                onClick={() => setShowIssueForm(true)}
                className="flex items-center justify-center gap-2 rounded-lg border border-amber-500 px-5 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50"
              >
                <FaExclamationTriangle />
                Report Issue Again
              </button>
            </div>

            {showIssueForm && (
              <form
                onSubmit={handleReportIssue}
                className="mt-5 space-y-4 rounded-xl border border-amber-200 bg-amber-50/50 p-4"
              >
                <h3 className="font-bold text-gray-800">
                  Report Additional Issue
                </h3>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Issue Category *
                  </label>
                  <select
                    required
                    value={issueCategory}
                    onChange={(e) => setIssueCategory(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="">Select category</option>
                    <option value="Incorrect Information">
                      Incorrect Information
                    </option>
                    <option value="Missing Information">
                      Missing Information
                    </option>
                    <option value="Invalid Document">
                      Invalid Document
                    </option>
                    <option value="Document Mismatch">
                      Document Mismatch
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Issue Description *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    placeholder="Explain what still needs to be corrected..."
                    className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setShowIssueForm(false)}
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700"
                  >
                    Submit Issue
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        {decision !== "Pending Re-verification" && (
          <div className="mt-5 rounded-lg bg-gray-50 p-4">
            <p className="text-sm font-semibold text-gray-800">
              Decision Recorded: {decision}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              This demo decision is stored temporarily in page state.
            </p>
          </div>
        )}
      </div>

      {/* History */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <FaHistory className="text-blue-600" />
          <h2 className="font-bold text-gray-800">
            Application History
          </h2>
        </div>

        <div className="mt-5 space-y-4">
          {[...application.history, ...decisionHistory].map(
            (item, index) => (
              <div key={index} className="flex gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <FaHistory size={13} />
                </div>

                <div className="min-w-0 flex-1 border-b border-gray-100 pb-4">
                  <p className="text-sm font-semibold text-gray-800">
                    {item.action}
                  </p>

                  {item.description && (
                    <p className="mt-1 text-sm text-gray-600">
                      {item.description}
                    </p>
                  )}

                  {item.category && (
                    <p className="mt-1 text-xs text-gray-500">
                      Category: {item.category}
                    </p>
                  )}

                  <p className="mt-1 text-xs text-gray-500">
                    {item.user} · {item.date}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      <p className="rounded-lg bg-blue-50 p-4 text-xs leading-5 text-blue-800">
        Department Office users can review corrected information and
        record a new decision. All decisions, issue reports and
        re-verification records must be permanently stored in the
        backend audit trail in the final system.
      </p>
    </div>
  );
};

export default ReverificationDetails;
