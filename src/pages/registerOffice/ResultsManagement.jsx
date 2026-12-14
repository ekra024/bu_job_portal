
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaTrophy,
  FaClock,
  FaCheckCircle,
  FaEye,
  FaFilter,
  FaEdit,
  FaBullhorn,
} from "react-icons/fa";

const initialResults = [
  {
    id: "RES-2026-001",
    eventId: "EVT-2026-001",
    eventTitle: "Lecturer Written Examination",
    circular: "Lecturer - CSE",
    applicantId: "APP-2026-001",
    applicantName: "Rahim Ahmed",
    department: "Computer Science and Engineering",
    score: 85,
    remarks: "Excellent performance.",
    resultStatus: "Selected",
    publicationStatus: "Published",
    resultDate: "2026-12-10",
  },
  {
    id: "RES-2026-002",
    eventId: "EVT-2026-001",
    eventTitle: "Lecturer Written Examination",
    circular: "Lecturer - CSE",
    applicantId: "APP-2026-006",
    applicantName: "Karim Hasan",
    department: "Computer Science and Engineering",
    score: 72,
    remarks: "Good performance.",
    resultStatus: "Qualified",
    publicationStatus: "Draft",
    resultDate: "",
  },
  {
    id: "RES-2026-003",
    eventId: "EVT-2026-002",
    eventTitle: "Administrative Officer Interview",
    circular: "Administrative Officer",
    applicantId: "APP-2026-002",
    applicantName: "Nusrat Jahan",
    department: "Administration",
    score: 90,
    remarks: "Strong interview performance.",
    resultStatus: "Selected",
    publicationStatus: "Published",
    resultDate: "2026-12-11",
  },
  {
    id: "RES-2026-004",
    eventId: "EVT-2026-002",
    eventTitle: "Administrative Officer Interview",
    circular: "Administrative Officer",
    applicantId: "APP-2026-007",
    applicantName: "Sadia Islam",
    department: "Administration",
    score: 45,
    remarks: "Did not meet the required criteria.",
    resultStatus: "Not Selected",
    publicationStatus: "Draft",
    resultDate: "",
  },
];

const ResultsManagement = () => {
  const [results, setResults] = useState(initialResults);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [publicationFilter, setPublicationFilter] = useState("All");
  const [selectedResult, setSelectedResult] = useState(null);
  const [editResult, setEditResult] = useState(null);

  const filteredResults = useMemo(() => {
    return results.filter((result) => {
      const searchMatch = [
        result.id,
        result.applicantId,
        result.applicantName,
        result.circular,
        result.eventTitle,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" ||
        result.resultStatus === statusFilter;

      const publicationMatch =
        publicationFilter === "All" ||
        result.publicationStatus === publicationFilter;

      return searchMatch && statusMatch && publicationMatch;
    });
  }, [results, search, statusFilter, publicationFilter]);

  const selectedCount = results.filter(
    (result) => result.resultStatus === "Selected"
  ).length;

  const qualifiedCount = results.filter(
    (result) => result.resultStatus === "Qualified"
  ).length;

  const draftCount = results.filter(
    (result) => result.publicationStatus === "Draft"
  ).length;

  const publishedCount = results.filter(
    (result) => result.publicationStatus === "Published"
  ).length;

  const getResultStyle = (status) => {
    const styles = {
      Selected: "bg-green-100 text-green-700",
      Qualified: "bg-blue-100 text-blue-700",
      "Not Selected": "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  const getPublicationStyle = (status) => {
    return status === "Published"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700";
  };

  const updateResult = (field, value) => {
    setEditResult((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const saveResult = (e) => {
    e.preventDefault();

    setResults((previous) =>
      previous.map((result) =>
        result.id === editResult.id
          ? {
              ...result,
              score: Number(editResult.score),
              remarks: editResult.remarks,
              resultStatus: editResult.resultStatus,
              publicationStatus: "Draft",
              resultDate: "",
            }
          : result
      )
    );

    setEditResult(null);
  };

  const publishResult = (resultId) => {
    const confirmed = window.confirm(
      "Are you sure you want to publish this result? Applicants will be able to view it."
    );

    if (!confirmed) return;

    setResults((previous) =>
      previous.map((result) =>
        result.id === resultId
          ? {
              ...result,
              publicationStatus: "Published",
              resultDate: new Date().toISOString().split("T")[0],
            }
          : result
      )
    );
  };

  const publishEventResults = (eventId) => {
    const eventResults = results.filter(
      (result) => result.eventId === eventId
    );

    if (eventResults.length === 0) return;

    if (
      eventResults.some(
        (result) => result.publicationStatus !== "Draft"
      )
    ) {
      alert(
        "This event contains already published results. Publish remaining drafts individually."
      );
      return;
    }

    const confirmed = window.confirm(
      "Publish all draft results for this event?"
    );

    if (!confirmed) return;

    setResults((previous) =>
      previous.map((result) =>
        result.eventId === eventId
          ? {
              ...result,
              publicationStatus: "Published",
              resultDate: new Date().toISOString().split("T")[0],
            }
          : result
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Results Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review, manage and publish examination and interview results.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <FaTrophy className="text-2xl text-green-500" />
          <p className="mt-3 text-sm text-gray-500">Selected Applicants</p>
          <h2 className="mt-1 text-2xl font-bold text-green-600">
            {selectedCount}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <FaCheckCircle className="text-2xl text-blue-500" />
          <p className="mt-3 text-sm text-gray-500">Qualified Applicants</p>
          <h2 className="mt-1 text-2xl font-bold text-blue-600">
            {qualifiedCount}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <FaClock className="text-2xl text-yellow-500" />
          <p className="mt-3 text-sm text-gray-500">Draft Results</p>
          <h2 className="mt-1 text-2xl font-bold text-yellow-600">
            {draftCount}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <FaBullhorn className="text-2xl text-purple-500" />
          <p className="mt-3 text-sm text-gray-500">Published Results</p>
          <h2 className="mt-1 text-2xl font-bold text-purple-600">
            {publishedCount}
          </h2>
        </div>
      </div>

      {/* Results Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b p-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Applicant Results
            </h2>
            <p className="text-sm text-gray-500">
              Review individual results and publication status.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search applicant, event or result ID..."
                className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="relative">
              <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border py-2 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-48"
              >
                <option value="All">All Result Status</option>
                <option value="Selected">Selected</option>
                <option value="Qualified">Qualified</option>
                <option value="Not Selected">Not Selected</option>
              </select>
            </div>

            <select
              value={publicationFilter}
              onChange={(e) => setPublicationFilter(e.target.value)}
              className="rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500 sm:w-48"
            >
              <option value="All">All Publication Status</option>
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-300 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4">Result ID</th>
                <th className="px-5 py-4">Applicant</th>
                <th className="px-5 py-4">Selection Event</th>
                <th className="px-5 py-4">Score</th>
                <th className="px-5 py-4">Result Status</th>
                <th className="px-5 py-4">Publication</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredResults.map((result) => (
                <tr key={result.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-blue-700">
                    {result.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {result.applicantName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {result.applicantId}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium">{result.eventTitle}</p>
                    <p className="text-xs text-gray-500">
                      {result.circular}
                    </p>
                  </td>

                  <td className="px-5 py-4 font-semibold">
                    {result.score}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getResultStyle(
                        result.resultStatus
                      )}`}
                    >
                      {result.resultStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getPublicationStyle(
                        result.publicationStatus
                      )}`}
                    >
                      {result.publicationStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => setSelectedResult(result)}
                        title="View Result"
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <FaEye />
                      </button>

                      {result.publicationStatus === "Draft" && (
                        <>
                          <button
                            onClick={() => setEditResult({ ...result })}
                            title="Edit Result"
                            className="rounded-lg bg-yellow-50 p-2 text-yellow-600 hover:bg-yellow-100"
                          >
                            <FaEdit />
                          </button>

                          <button
                            onClick={() => publishResult(result.id)}
                            title="Publish Result"
                            className="rounded-lg bg-green-50 p-2 text-green-600 hover:bg-green-100"
                          >
                            <FaBullhorn />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredResults.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center text-gray-500">
                    No result records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Event-wise Publication */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">
          Event-wise Result Publication
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Publish all draft results belonging to a selection event.
        </p>

        <div className="mt-4 space-y-3">
          {[...new Map(results.map((item) => [item.eventId, item])).values()].map(
            (event) => {
              const eventResults = results.filter(
                (item) => item.eventId === event.eventId
              );

              const pending = eventResults.filter(
                (item) => item.publicationStatus === "Draft"
              ).length;

              return (
                <div
                  key={event.eventId}
                  className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {event.eventTitle}
                    </p>
                    <p className="text-sm text-gray-500">
                      {eventResults.length} applicants · {pending} draft results
                    </p>
                  </div>

                  <button
                    disabled={pending === 0}
                    onClick={() => publishEventResults(event.eventId)}
                    className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Publish Event Results
                  </button>
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* View Result Modal */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
              <h2 className="text-lg font-bold text-gray-800">
                Result Details
              </h2>
              <button
                onClick={() => setSelectedResult(null)}
                className="text-xl text-gray-500"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 p-6">
              {[
                ["Result ID", selectedResult.id],
                ["Applicant", selectedResult.applicantName],
                ["Application ID", selectedResult.applicantId],
                ["Department", selectedResult.department],
                ["Selection Event", selectedResult.eventTitle],
                ["Score", selectedResult.score],
                ["Result Status", selectedResult.resultStatus],
                ["Publication Status", selectedResult.publicationStatus],
                ["Result Date", selectedResult.resultDate || "Not published"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:justify-between"
                >
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className="wrap-break-words text-sm font-medium text-gray-800 sm:text-right">
                    {value}
                  </span>
                </div>
              ))}

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Remarks
                </p>
                <p className="text-sm text-gray-600">
                  {selectedResult.remarks || "No remarks provided."}
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 border-t bg-white p-5 text-right">
              <button
                onClick={() => setSelectedResult(null)}
                className="rounded-lg border px-5 py-2 text-sm text-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Result Modal */}
      {editResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
              <h2 className="text-lg font-bold text-gray-800">
                Edit Result
              </h2>
              <button
                onClick={() => setEditResult(null)}
                className="text-xl text-gray-500"
              >
                &times;
              </button>
            </div>

            <form onSubmit={saveResult} className="space-y-4 p-6">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Applicant
                </label>
                <input
                  readOnly
                  value={editResult.applicantName}
                  className="w-full rounded-lg border bg-gray-50 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Score *
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  value={editResult.score}
                  onChange={(e) => updateResult("score", e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Result Status *
                </label>
                <select
                  required
                  value={editResult.resultStatus}
                  onChange={(e) =>
                    updateResult("resultStatus", e.target.value)
                  }
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                >
                  <option value="Selected">Selected</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Not Selected">Not Selected</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Remarks
                </label>
                <textarea
                  rows="3"
                  value={editResult.remarks}
                  onChange={(e) => updateResult("remarks", e.target.value)}
                  className="w-full rounded-lg border p-3 text-sm"
                  placeholder="Enter result remarks..."
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setEditResult(null)}
                  className="rounded-lg border px-5 py-2 text-sm text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Save as Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsManagement;
