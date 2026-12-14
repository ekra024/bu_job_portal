
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationCircle,
  FaSearch,
  FaInfoCircle,
} from "react-icons/fa";
import { sampleCirculars } from "../../data/circulars";

const SmartEligibilityChecker = () => {
  const availableCirculars = sampleCirculars.filter(
    (circular) => circular.published
  );

  const [selectedSlug, setSelectedSlug] = useState("");

  const selectedCircular = availableCirculars.find(
    (circular) => circular.slug === selectedSlug
  );

  // Demo evaluation: actual profile comparison will be implemented
  // after backend integration.
  const demoResults = [
    {
      status: "Unable to Evaluate",
      reason: "Your saved profile information is not connected yet.",
    },
  ];

  const getStatusStyle = (status) => {
    if (status === "Satisfied") {
      return "bg-green-100 text-green-700";
    }
    if (status === "Not Satisfied") {
      return "bg-red-100 text-red-700";
    }
    return "bg-amber-100 text-amber-700";
  };

  const getStatusIcon = (status) => {
    if (status === "Satisfied") return <FaCheckCircle />;
    if (status === "Not Satisfied") return <FaTimesCircle />;
    return <FaExclamationCircle />;
  };

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-7">
          <p className="text-sm font-medium text-blue-700">
            Applicant Dashboard
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            Smart Eligibility Checker
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Check how your available profile information matches the
            eligibility criteria of a recruitment circular.
          </p>
        </div>

        {/* Circular Selection */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 font-bold text-slate-800">
            Select Recruitment Circular
          </h2>

          <label className="mb-2 block text-sm font-medium text-slate-600">
            Recruitment Position
          </label>

          <select
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Choose a recruitment circular</option>

            {availableCirculars.map((circular) => (
              <option key={circular.id} value={circular.slug}>
                {circular.title} - {circular.department}
              </option>
            ))}
          </select>

          <p className="mt-2 text-xs text-slate-500">
            Select a circular to review its eligibility criteria.
          </p>
        </section>

        {/* Results */}
        {selectedCircular ? (
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-800">
                Eligibility Assessment
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {selectedCircular.title} — {selectedCircular.department}
              </p>
            </div>

            <div className="mb-5 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
              <FaInfoCircle className="mt-0.5 shrink-0 text-amber-600" />
              <p className="text-xs leading-5 text-amber-800">
                This is a demonstration assessment. Your actual profile
                information is not connected yet, so the system cannot
                determine whether you satisfy the criteria.
              </p>
            </div>

            <h3 className="mb-3 font-semibold text-slate-800">
              Eligibility Criteria
            </h3>

            <div className="space-y-3">
              {selectedCircular.eligibility?.map((criterion, index) => {
                const result = demoResults[0];

                return (
                  <div
                    key={index}
                    className="rounded-lg border border-slate-200 p-4"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <p className="text-sm leading-6 text-slate-700">
                        <span className="mr-2 font-semibold text-slate-400">
                          {index + 1}.
                        </span>
                        {criterion}
                      </p>

                      <span
                        className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(result.status)}`}
                      >
                        {getStatusIcon(result.status)}
                        {result.status}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      {result.reason}
                    </p>
                  </div>
                );
              })}

              {!selectedCircular.eligibility?.length && (
                <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                  No eligibility criteria are available for this circular.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/applicant/profile"
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Review My Profile
              </Link>

              <Link
                to={`/circulars/${selectedCircular.slug}`}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                View Circular Details
              </Link>
            </div>
          </section>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
            <FaSearch className="mx-auto text-3xl text-slate-300" />
            <h3 className="mt-4 font-semibold text-slate-700">
              No Circular Selected
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Select a recruitment circular above to view its eligibility
              criteria.
            </p>
          </div>
        )}

        {/* Important Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <FaInfoCircle className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            Eligibility results are preliminary guidance only. Final
            verification of applicant information and supporting documents
            remains the responsibility of the relevant Department Office.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SmartEligibilityChecker;
