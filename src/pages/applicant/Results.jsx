
import { useMemo, useState } from "react";
import {
  FaAward,
  FaSearch,
  FaCalendarAlt,
  FaFileAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaInfoCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";

// Demo data: Only officially published results are included.
const sampleResults = [
  {
    id: "RES-2026-001",
    applicationId: "APP-2026-001",
    position: "Assistant Professor",
    department: "Department of CSE",
    resultType: "Written Examination",
    score: 82,
    resultStatus: "Qualified",
    remarks: "Qualified for the next stage of the recruitment process.",
    publicationDate: "10 December 2026",
    published: true,
  },
  {
    id: "RES-2026-002",
    applicationId: "APP-2026-002",
    position: "Lecturer",
    department: "Department of Mathematics",
    resultType: "Final Result",
    score: null,
    resultStatus: "Not Selected",
    remarks: "The final recruitment result has been published.",
    publicationDate: "08 December 2026",
    published: true,
  },
];

const Results = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  // Never display unpublished results.
  const publishedResults = useMemo(
    () => sampleResults.filter((result) => result.published === true),
    []
  );

  const filteredResults = publishedResults.filter((result) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      result.applicationId.toLowerCase().includes(searchText) ||
      result.position.toLowerCase().includes(searchText) ||
      result.department.toLowerCase().includes(searchText);

    const matchesFilter =
      activeFilter === "All" ||
      result.resultStatus === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const qualifiedCount = publishedResults.filter(
    (result) => result.resultStatus === "Qualified"
  ).length;

  const notSelectedCount = publishedResults.filter(
    (result) => result.resultStatus === "Not Selected"
  ).length;

  const getStatusStyle = (status) => {
    if (status === "Qualified") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Not Selected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          My Results
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View officially published examination and recruitment results
          related to your applications.
        </p>
      </div>

      {/* Information Notice */}
      <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <FaInfoCircle className="mt-1 shrink-0 text-blue-600" />
        <div>
          <h3 className="font-semibold text-blue-800">
            Official Result Information
          </h3>
          <p className="mt-1 text-sm text-blue-700">
            Only results officially published by the University are
            displayed here. Unpublished results are not accessible.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
              <FaAward />
            </div>
            <div>
              <p className="text-sm text-gray-500">Published Results</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {publishedResults.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-3 text-green-600">
              <FaCheckCircle />
            </div>
            <div>
              <p className="text-sm text-gray-500">Qualified</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {qualifiedCount}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-100 p-3 text-red-600">
              <FaTimesCircle />
            </div>
            <div>
              <p className="text-sm text-gray-500">Not Selected</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {notSelectedCount}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by application ID, position or department..."
            className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={activeFilter}
          onChange={(e) => setActiveFilter(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="All">All Results</option>
          <option value="Qualified">Qualified</option>
          <option value="Not Selected">Not Selected</option>
        </select>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        {filteredResults.map((result) => (
          <div
            key={result.id}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="flex gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-600">
                  <FaAward />
                </div>

                <div>
                  <h2 className="font-bold text-gray-800">
                    {result.position}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {result.department}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Application ID: {result.applicationId}
                  </p>
                </div>
              </div>

              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                  result.resultStatus
                )}`}
              >
                {result.resultStatus}
              </span>
            </div>

            <div className="my-4 border-t border-gray-100" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-gray-500">Result Type</p>
                <p className="mt-1 text-sm font-medium text-gray-700">
                  {result.resultType}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Score</p>
                <p className="mt-1 text-sm font-medium text-gray-700">
                  {result.score !== null
                    ? `${result.score} / 100`
                    : "Not Provided"}
                </p>
              </div>

              <div className="flex gap-2">
                <FaCalendarAlt className="mt-1 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">
                    Publication Date
                  </p>
                  <p className="text-sm font-medium text-gray-700">
                    {result.publicationDate}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500">Result ID</p>
                <p className="mt-1 text-sm font-medium text-gray-700">
                  {result.id}
                </p>
              </div>
            </div>

            {/* Remarks */}
            {result.remarks && (
              <div className="mt-4 rounded-lg bg-gray-50 p-3">
                <p className="text-xs font-semibold text-gray-500">
                  Official Remarks
                </p>
                <p className="mt-1 text-sm text-gray-700">
                  {result.remarks}
                </p>
              </div>
            )}

            {/* Related Application */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
              <span className="flex items-center gap-2 text-xs font-medium text-green-700">
                <FaCheckCircle />
                Officially Published
              </span>

              <Link
                to={`/applicant/my-applications/${result.applicationId}`}
                className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                <FaFileAlt />
                View Application
              </Link>
            </div>
          </div>
        ))}

        {/* Empty State */}
        {filteredResults.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center">
            <FaAward className="mx-auto text-4xl text-gray-300" />
            <h3 className="mt-4 font-semibold text-gray-700">
              No Results Found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              No published results match your search or selected filter.
            </p>
          </div>
        )}
      </div>

      {/* Demo Notice */}
      <p className="text-xs text-gray-400">
        Note: These are sample records for interface testing only.
        Actual results will be displayed after official publication
        through the system.
      </p>
    </div>
  );
};

export default Results;
