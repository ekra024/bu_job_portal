
import {
  FaIdCard,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaDownload,
  FaEye,
  FaInfoCircle,
  FaBriefcase,
} from "react-icons/fa";

const sampleAdmitCards = [
  {
    id: "APP-2026-001",
    position: "Assistant Professor",
    department: "Department of CSE",
    circular: "Lecturer and Assistant Professor Recruitment",
    eventType: "Written Examination",
    examDate: "Not Published",
    examTime: "Not Published",
    venue: "Not Published",
    status: "Not Published",
    available: false,
  },
  {
    id: "APP-2026-002",
    position: "Lecturer",
    department: "Department of Mathematics",
    circular: "Lecturer Recruitment",
    eventType: "Interview",
    examDate: "Not Published",
    examTime: "Not Published",
    venue: "Not Published",
    status: "Not Published",
    available: false,
  },
];

const AdmitCard = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Admit Cards
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View and download your examination or interview admit cards.
        </p>
      </div>

      {/* Information Notice */}
      <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <FaInfoCircle className="mt-1 shrink-0 text-blue-600" />
        <div>
          <h3 className="font-semibold text-blue-800">
            Important Information
          </h3>
          <p className="mt-1 text-sm text-blue-700">
            Admit cards will be available here after the University
            officially publishes them for eligible applicants.
          </p>
        </div>
      </div>

      {/* Admit Card List */}
      <div className="space-y-4">
        {sampleAdmitCards.map((card) => (
          <div
            key={card.id}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            {/* Card Header */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="flex gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-700">
                  <FaIdCard />
                </div>

                <div>
                  <h2 className="font-bold text-gray-800">
                    {card.position}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {card.department}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Application ID: {card.id}
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                {card.status}
              </span>
            </div>

            <div className="my-4 border-t border-gray-100" />

            {/* Application Details */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex gap-3">
                <FaBriefcase className="mt-1 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Circular</p>
                  <p className="text-sm font-medium text-gray-700">
                    {card.circular}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <FaCalendarAlt className="mt-1 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">
                    Examination / Interview Date
                  </p>
                  <p className="text-sm font-medium text-gray-700">
                    {card.examDate}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <FaClock className="mt-1 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Time</p>
                  <p className="text-sm font-medium text-gray-700">
                    {card.examTime}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <FaMapMarkerAlt className="mt-1 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Venue</p>
                  <p className="text-sm font-medium text-gray-700">
                    {card.venue}
                  </p>
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-500">
                {card.available
                  ? "Your admit card is available."
                  : "Your admit card has not been published yet."}
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={!card.available}
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  <FaEye />
                  View
                </button>

                <button
                  type="button"
                  disabled={!card.available}
                  className="flex items-center justify-center gap-2 rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
                >
                  <FaDownload />
                  Download
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {sampleAdmitCards.length === 0 && (
        <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center">
          <FaIdCard className="mx-auto text-4xl text-gray-300" />
          <h3 className="mt-4 font-semibold text-gray-700">
            No Admit Cards Available
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Admit cards will appear here when they are officially published.
          </p>
        </div>
      )}
    </div>
  );
};

export default AdmitCard;
