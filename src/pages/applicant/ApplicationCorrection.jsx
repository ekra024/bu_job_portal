
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaExclamationCircle,
  FaFileUpload,
  FaCheckCircle,
  FaInfoCircle,
  FaCloudUploadAlt,
} from "react-icons/fa";

const correctionApplications = {
  "APP-2026-003": {
    id: "APP-2026-003",
    position: "Office Assistant",
    department: "Administrative Office",
    status: "Issue Reported",
    issue: {
      field: "Academic Certificate",
      description:
        "The uploaded academic certificate is unclear and cannot be verified.",
      instruction:
        "Upload a clear and readable copy of the required academic certificate.",
      documentRequired: true,
    },
  },
};

const ApplicationCorrection = () => {
  const { applicationId } = useParams();

  const application = correctionApplications[applicationId];

  const [selectedFile, setSelectedFile] = useState(null);
  const [additionalNote, setAdditionalNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only PDF, JPG, PNG, DOC and DOCX files are allowed.");
      setSelectedFile(null);
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must not exceed 5MB.");
      setSelectedFile(null);
      e.target.value = "";
      return;
    }

    setError("");
    setSelectedFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setError("Please upload the corrected academic certificate.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  if (!application) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 p-5">
        <div className="max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <FaExclamationCircle className="mx-auto text-4xl text-slate-300" />
          <h2 className="mt-4 text-xl font-bold text-slate-800">
            Application Not Found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            No correction request was found for this application.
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

  if (submitted) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-slate-50 p-5">
        <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <FaCheckCircle className="mx-auto text-5xl text-green-600" />

          <h2 className="mt-5 text-2xl font-bold text-slate-800">
            Correction Submitted
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Your corrected document has been submitted in this demonstration.
            After backend integration, the application will be forwarded to
            the respective Department Office for re-verification.
          </p>

          <div className="mt-6 rounded-lg bg-blue-50 p-4 text-left">
            <p className="text-xs text-blue-700">Application Number</p>
            <p className="mt-1 font-semibold text-blue-900">
              {application.id}
            </p>

            <p className="mt-3 text-xs text-blue-700">Corrected Document</p>
            <p className="mt-1 break-all text-sm font-medium text-blue-900">
              {selectedFile.name}
            </p>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Demo only: This submission is not permanently saved yet.
          </p>

          <Link
            to={`/applicant/my-applications/${application.id}`}
            className="mt-6 inline-flex rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Back to Application Details
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-4xl">

        {/* Back Navigation */}
        <Link
          to={`/applicant/my-applications/${application.id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          <FaArrowLeft />
          Back to Application Details
        </Link>

        {/* Header */}
        <div className="mb-7">
          <p className="text-sm font-medium text-blue-700">
            Applicant Dashboard
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            Application Correction
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Review the reported issue, make the necessary correction and
            resubmit your application for verification.
          </p>
        </div>

        {/* Application Information */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 font-bold text-slate-800">
            Application Information
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-500">Application Number</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {application.id}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Current Status</p>
              <span className="mt-1 inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                {application.status}
              </span>
            </div>

            <div>
              <p className="text-xs text-slate-500">Position</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {application.position}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Department</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {application.department}
              </p>
            </div>
          </div>
        </section>

        {/* Issue Report */}
        <section className="mb-6 rounded-xl border border-red-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2 text-red-700">
            <FaExclamationCircle />
            <h2 className="font-bold">Issue Reported by Department Office</h2>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">
                Reported Issue
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {application.issue.description}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">
                Information / Document
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {application.issue.field}
              </p>
            </div>

            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-xs font-semibold uppercase text-red-700">
                Correction Instructions
              </p>
              <p className="mt-2 text-sm leading-6 text-red-800">
                {application.issue.instruction}
              </p>
            </div>
          </div>
        </section>

        {/* Correction Form */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-bold text-slate-800">
            Submit Corrected Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Correct only the information or document identified in the issue
            report.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">

            {/* Document Upload */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Replacement Document *
              </label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center transition hover:border-blue-500 hover:bg-blue-50">
                <FaCloudUploadAlt className="text-3xl text-blue-600" />

                <span className="mt-3 text-sm font-semibold text-slate-700">
                  Click to upload corrected document
                </span>

                <span className="mt-2 text-xs text-slate-500">
                  PDF, JPG, PNG, DOC or DOCX (Maximum 5MB)
                </span>

                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {selectedFile && (
                <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <FaFileUpload className="shrink-0 text-green-700" />
                    <div className="min-w-0">
                      <p className="break-all text-sm font-semibold text-green-800">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-green-700">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="shrink-0 text-xs font-semibold text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Additional Note */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Additional Note (Optional)
              </label>

              <textarea
                rows="4"
                value={additionalNote}
                onChange={(e) => setAdditionalNote(e.target.value)}
                placeholder="Write any additional information about your correction..."
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {/* Notice */}
            <div className="flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50 p-4">
              <FaInfoCircle className="mt-0.5 shrink-0 text-blue-700" />
              <p className="text-xs leading-5 text-blue-800">
                Please ensure that the replacement document is correct and
                readable. After resubmission, the application will be sent
                back to the respective Department Office for re-verification.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
              <Link
                to={`/applicant/my-applications/${application.id}`}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                <FaCheckCircle />
                Resubmit Application
              </button>
            </div>
          </form>
        </section>

        {/* Demo Notice */}
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-xs leading-5 text-blue-800">
            Demonstration page: File selection and validation work in the
            frontend. Actual document storage, application status updates,
            notifications and departmental re-verification will be
            implemented during backend integration.
          </p>
        </div>

      </div>
    </div>
  );
};

export default ApplicationCorrection;
