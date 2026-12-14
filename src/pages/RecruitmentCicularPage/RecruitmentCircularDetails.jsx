
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaBriefcase,
  FaBuilding,
  FaCalendarAlt,
  FaCheckCircle,
  FaFileAlt,
  FaMoneyBillWave,
} from "react-icons/fa";

import {sampleCirculars} from "../../data/circulars"

const RecruitmentCircularDetails = () => {
  const { slug } = useParams();

  const circular = sampleCirculars.find(
    (item) => item.slug === slug
  );

  if (!circular) {
    return (
      <section className="min-h-screen bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800">
            Circular Not Found
          </h2>

          <p className="mt-3 text-gray-600">
            The recruitment circular you are looking for does not exist.
          </p>

          <Link
            to="/circulars"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            <FaArrowLeft />
            Back to Circulars
          </Link>
        </div>
      </section>
    );
  }

  const isOpen = circular.status === "Open";

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Back Button */}
        <Link
          to="/circulars"
          className="mb-8 inline-flex items-center gap-2 font-medium text-blue-700 hover:text-blue-900"
        >
          <FaArrowLeft />
          Back to Circulars
        </Link>

        {/* Circular Header */}
        <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

            <div>
              <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                {circular.type}
              </span>

              <h1 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
                {circular.title}
              </h1>

              <div className="mt-5 flex flex-col gap-3 text-gray-600 sm:flex-row sm:flex-wrap">
                <p className="flex items-center gap-2">
                  <FaBuilding className="text-blue-700" />
                  {circular.department}
                </p>

                <p className="flex items-center gap-2">
                  <FaBriefcase className="text-blue-700" />
                  {circular.designation}
                </p>
              </div>
            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
                isOpen
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {circular.status}
            </span>
          </div>

          <div className="mt-8 grid gap-5 border-t border-gray-100 pt-6 sm:grid-cols-2">

            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-xl text-blue-700" />
              <div>
                <p className="text-sm text-gray-500">
                  Application Start Date
                </p>
                <p className="font-semibold text-gray-800">
                  {circular.applicationStartDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-xl text-blue-700" />
              <div>
                <p className="text-sm text-gray-500">
                  Application Deadline
                </p>
                <p className="font-semibold text-gray-800">
                  {circular.deadline}
                </p>
              </div>
            </div>
          </div>

          {/* Apply Button */}
          <div className="mt-8 border-t border-gray-100 pt-6">
            {isOpen ? (
              <Link
                to="/signin"
                state={{ from: `/circulars/${circular.slug}` }}
                className="inline-flex w-full items-center justify-center rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 sm:w-auto"
              >
                Apply Now
              </Link>
            ) : (
              <button
                disabled
                className="cursor-not-allowed rounded-lg bg-gray-300 px-6 py-3 font-semibold text-gray-600"
              >
                Application Closed
              </button>
            )}
          </div>
        </div>

        {/* Main Details */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">

          {/* Left Content */}
          <div className="space-y-8 lg:col-span-2">

            {/* Description */}
            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-bold text-gray-900">
                Job Description
              </h2>

              <p className="mt-4 leading-8 text-gray-600">
                {circular.description}
              </p>

              <h3 className="mt-7 font-bold text-gray-800">
                Responsibilities
              </h3>

              <ul className="mt-4 space-y-3">
                {circular.responsibilities.map((item, index) => (
                  <li key={index} className="flex gap-3 text-gray-600">
                    <FaCheckCircle className="mt-1 shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Eligibility */}
            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-bold text-gray-900">
                Eligibility Requirements
              </h2>

              <ul className="mt-5 space-y-3">
                {circular.eligibility.map((item, index) => (
                  <li key={index} className="flex gap-3 text-gray-600">
                    <FaCheckCircle className="mt-1 shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Instructions */}
            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-bold text-gray-900">
                Application Instructions
              </h2>

              <ol className="mt-5 list-inside list-decimal space-y-3 text-gray-600">
                {circular.applicationInstructions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">

            {/* Required Documents */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <FaFileAlt className="text-xl text-blue-700" />
                <h2 className="text-lg font-bold text-gray-900">
                  Required Documents
                </h2>
              </div>

              <ul className="mt-5 space-y-3">
                {circular.requiredDocuments.map((item, index) => (
                  <li key={index} className="flex gap-2 text-sm text-gray-600">
                    <FaCheckCircle className="mt-1 shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Fee */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <FaMoneyBillWave className="text-xl text-blue-700" />
                <h2 className="text-lg font-bold text-gray-900">
                  Application Fee
                </h2>
              </div>

              {circular.applicationFee.required ? (
                <>
                  <p className="mt-4 font-semibold text-gray-800">
                    Amount: {circular.applicationFee.amount}
                  </p>

                  <p className="mt-2 text-sm leading-7 text-gray-600">
                    {circular.applicationFee.instructions}
                  </p>
                </>
              ) : (
                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {circular.applicationFee.instructions}
                </p>
              )}
            </div>

            {/* Attachment */}
            {circular.attachment && (
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="font-bold text-gray-900">
                  Official Circular
                </h2>

                <a
                  href={circular.attachment}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex text-sm font-semibold text-blue-700 hover:underline"
                >
                  View Circular Attachment
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Demo Notice */}
        <p className="mt-8 rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm leading-6 text-yellow-800">
          Demonstration content: The information displayed on this page is
          sample data and does not represent an official University of
          Barishal recruitment circular.
        </p>
      </div>
    </section>
  );
};

export default RecruitmentCircularDetails;
