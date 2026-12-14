
import { useState } from "react";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaFileAlt,
  FaUser,
  FaClock,
  FaTimes,
} from "react-icons/fa";

const issueCategories = [
  "Incorrect Information",
  "Missing Information",
  "Invalid Document",
  "Unsupported Qualification",
  "Document Mismatch",
  "Other",
];

const VerificationDecision = ({
  applicationId,
  applicantName,
}) => {
  const [status, setStatus] = useState("Pending Review");
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [issueCategory, setIssueCategory] = useState("");
  const [description, setDescription] = useState("");
  const [relatedDocument, setRelatedDocument] = useState("");
  const [decisionDetails, setDecisionDetails] = useState(null);

  const handleVerify = () => {
    const confirmed = window.confirm(
      "Are you sure you want to verify this application?"
    );

    if (!confirmed) return;

    setStatus("Verified");
    setDecisionDetails({
      action: "Application Verified",
      user: "Department Office User (Demo)",
      date: new Date().toLocaleString(),
    });
  };

  const handleReportIssue = (e) => {
    e.preventDefault();

    if (!issueCategory || !description.trim()) return;

    setStatus("Issue Reported");
    setDecisionDetails({
      action: "Issue Reported",
      category: issueCategory,
      description,
      relatedDocument: relatedDocument || "Not specified",
      user: "Department Office User (Demo)",
      date: new Date().toLocaleString(),
    });

    setShowIssueForm(false);
    setIssueCategory("");
    setDescription("");
    setRelatedDocument("");
  };

  const statusStyle =
    status === "Verified"
      ? "bg-green-100 text-green-700"
      : status === "Issue Reported"
      ? "bg-amber-100 text-amber-700"
      : "bg-blue-100 text-blue-700";

  return (
    <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            Verification Decision
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Review the application and record an appropriate decision.
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusStyle}`}
        >
          {status}
        </span>
      </div>

      <div className="mt-5 rounded-lg bg-gray-50 p-4">
        <p className="text-sm text-gray-600">
          <span className="font-semibold text-gray-800">
            Application:
          </span>{" "}
          {applicationId}
        </p>
        <p className="mt-1 text-sm text-gray-600">
          <span className="font-semibold text-gray-800">
            Applicant:
          </span>{" "}
          {applicantName}
        </p>
      </div>

      {status === "Pending Review" && (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleVerify}
            className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <FaCheckCircle />
            Verify Application
          </button>

          <button
            onClick={() => setShowIssueForm(true)}
            className="flex items-center justify-center gap-2 rounded-lg border border-amber-500 px-5 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-50"
          >
            <FaExclamationTriangle />
            Report an Issue
          </button>
        </div>
      )}

      {showIssueForm && (
        <form
          onSubmit={handleReportIssue}
          className="mt-6 rounded-xl border border-amber-200 bg-amber-50/50 p-4 sm:p-5"
        >
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-800">
                Report Application Issue
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Clearly explain what the applicant needs to correct.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowIssueForm(false)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              aria-label="Close issue form"
            >
              <FaTimes />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Application Reference
              </label>
              <input
                type="text"
                value={applicationId}
                readOnly
                className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-600 outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Issue Category *
              </label>
              <select
                value={issueCategory}
                onChange={(e) => setIssueCategory(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="">Select an issue category</option>
                {issueCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Issue Description *
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                placeholder="Describe the incorrect, missing or unsupported information. Explain what the applicant needs to correct."
                className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Related Information / Document
              </label>
              <input
                type="text"
                value={relatedDocument}
                onChange={(e) => setRelatedDocument(e.target.value)}
                placeholder="Example: Bachelor's certificate or Education Information"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                Mention the related field or document if applicable.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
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
              Submit Issue Report
            </button>
          </div>
        </form>
      )}

      {decisionDetails && (
        <div className="mt-6 rounded-xl border border-gray-200 p-4">
          <h3 className="font-bold text-gray-800">
            Decision Information
          </h3>

          <div className="mt-4 space-y-3 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <FaCheckCircle className="text-green-600" />
              <span className="font-semibold text-gray-800">
                {decisionDetails.action}
              </span>
            </p>

            {decisionDetails.category && (
              <p>
                <span className="font-semibold text-gray-800">
                  Category:
                </span>{" "}
                {decisionDetails.category}
              </p>
            )}

            {decisionDetails.description && (
              <p>
                <span className="font-semibold text-gray-800">
                  Description:
                </span>{" "}
                {decisionDetails.description}
              </p>
            )}

            {decisionDetails.relatedDocument && (
              <p className="flex items-start gap-2">
                <FaFileAlt className="mt-1 text-gray-400" />
                <span>
                  <span className="font-semibold text-gray-800">
                    Related Information:
                  </span>{" "}
                  {decisionDetails.relatedDocument}
                </span>
              </p>
            )}

            <p className="flex items-center gap-2">
              <FaUser className="text-gray-400" />
              {decisionDetails.user}
            </p>

            <p className="flex items-center gap-2">
              <FaClock className="text-gray-400" />
              {decisionDetails.date}
            </p>
          </div>
        </div>
      )}

      <p className="mt-5 rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-800">
        Department Office users can verify an application or report
        an issue. They cannot directly modify the applicant's original
        submitted information.
      </p>

      <p className="mt-3 text-xs text-gray-400">
        Demo mode: decisions are stored temporarily in the current
        page state. Backend persistence, applicant notifications and
        permanent audit records will be implemented later.
      </p>
    </section>
  );
};

export default VerificationDecision;
