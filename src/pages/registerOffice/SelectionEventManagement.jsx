
import { useMemo, useState } from "react";
import {
  FaSearch,
  FaCalendarAlt,
  FaUsers,
  FaClock,
  FaPlus,
  FaEye,
  FaEdit,
  FaTrash,
  FaFilter,
  FaCheckCircle,
} from "react-icons/fa";

const initialEvents = [
  {
    id: "EVT-2026-001",
    title: "Lecturer Written Examination",
    circular: "Lecturer - CSE",
    department: "Computer Science and Engineering",
    type: "Written Examination",
    date: "2027-01-15",
    time: "10:00",
    location: "University of Barishal, Academic Building",
    status: "Scheduled",
    applicants: [
      {
        id: "APP-2026-001",
        name: "Rahim Ahmed",
        attendance: "Not Marked",
        score: "",
        remarks: "",
      },
      {
        id: "APP-2026-006",
        name: "Karim Hasan",
        attendance: "Not Marked",
        score: "",
        remarks: "",
      },
    ],
  },
  {
    id: "EVT-2026-002",
    title: "Administrative Officer Interview",
    circular: "Administrative Officer",
    department: "Administration",
    type: "Interview",
    date: "2027-01-18",
    time: "11:00",
    location: "Registrar Office Conference Room",
    status: "Scheduled",
    applicants: [
      {
        id: "APP-2026-002",
        name: "Nusrat Jahan",
        attendance: "Not Marked",
        score: "",
        remarks: "",
      },
    ],
  },
];

const shortlistedApplicants = [
  {
    id: "APP-2026-001",
    name: "Rahim Ahmed",
    circular: "Lecturer - CSE",
    department: "Computer Science and Engineering",
  },
  {
    id: "APP-2026-006",
    name: "Karim Hasan",
    circular: "Lecturer - CSE",
    department: "Computer Science and Engineering",
  },
  {
    id: "APP-2026-002",
    name: "Nusrat Jahan",
    circular: "Administrative Officer",
    department: "Administration",
  },
  {
    id: "APP-2026-007",
    name: "Sadia Islam",
    circular: "Administrative Officer",
    department: "Administration",
  },
];

const emptyEvent = {
  title: "",
  circular: "",
  department: "",
  type: "Written Examination",
  date: "",
  time: "",
  location: "",
};

const SelectionEventManagement = () => {
  const [events, setEvents] = useState(initialEvents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyEvent);
  const [selectedApplicantIds, setSelectedApplicantIds] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [applicantRecords, setApplicantRecords] = useState([]);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const searchMatch = [
        event.id,
        event.title,
        event.circular,
        event.department,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || event.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [events, search, statusFilter]);

  const scheduledCount = events.filter(
    (event) => event.status === "Scheduled"
  ).length;

  const completedCount = events.filter(
    (event) => event.status === "Completed"
  ).length;

  const totalParticipants = events.reduce(
    (total, event) => total + event.applicants.length,
    0
  );

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const availableApplicants = shortlistedApplicants.filter(
    (applicant) =>
      applicant.circular === formData.circular &&
      !events.some(
        (event) =>
          event.id !== editingId &&
          event.applicants.some((item) => item.id === applicant.id)
      )
  );

  const openCreateForm = () => {
    setEditingId(null);
    setFormData(emptyEvent);
    setSelectedApplicantIds([]);
    setShowForm(true);
  };

  const openEditForm = (event) => {
    setEditingId(event.id);
    setFormData({
      title: event.title,
      circular: event.circular,
      department: event.department,
      type: event.type,
      date: event.date,
      time: event.time,
      location: event.location,
    });
    setSelectedApplicantIds(event.applicants.map((item) => item.id));
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedApplicantIds.length === 0) {
      alert("Please select at least one shortlisted applicant.");
      return;
    }

    const participants = shortlistedApplicants
      .filter((applicant) => selectedApplicantIds.includes(applicant.id))
      .map((applicant) => {
        const existing = events
          .find((event) => event.id === editingId)
          ?.applicants.find((item) => item.id === applicant.id);

        return (
          existing || {
            id: applicant.id,
            name: applicant.name,
            attendance: "Not Marked",
            score: "",
            remarks: "",
          }
        );
      });

    if (editingId) {
      setEvents((previous) =>
        previous.map((event) =>
          event.id === editingId
            ? { ...event, ...formData, applicants: participants }
            : event
        )
      );
    } else {
      const newEvent = {
        ...formData,
        id: `EVT-${Date.now()}`,
        status: "Scheduled",
        applicants: participants,
      };

      setEvents((previous) => [newEvent, ...previous]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyEvent);
    setSelectedApplicantIds([]);
  };

  const deleteEvent = (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this selection event?"
    );

    if (!confirmed) return;

    setEvents((previous) =>
      previous.filter((event) => event.id !== eventId)
    );
  };

  const openApplicantRecords = (event) => {
    setSelectedEvent(event);
    setApplicantRecords(event.applicants.map((item) => ({ ...item })));
  };

  const updateApplicantRecord = (applicantId, field, value) => {
    setApplicantRecords((previous) =>
      previous.map((applicant) =>
        applicant.id === applicantId
          ? { ...applicant, [field]: value }
          : applicant
      )
    );
  };

  const saveApplicantRecords = () => {
    setEvents((previous) =>
      previous.map((event) =>
        event.id === selectedEvent.id
          ? { ...event, applicants: applicantRecords }
          : event
      )
    );

    setSelectedEvent(null);
    setApplicantRecords([]);
  };

  const markEventCompleted = (eventId) => {
    setEvents((previous) =>
      previous.map((event) =>
        event.id === eventId
          ? { ...event, status: "Completed" }
          : event
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Examination & Interview Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Schedule selection events and manage shortlisted applicants.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <FaPlus />
          Create Selection Event
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <FaCalendarAlt className="text-2xl text-blue-500" />
          <p className="mt-3 text-sm text-gray-500">Total Events</p>
          <h2 className="mt-1 text-2xl font-bold text-gray-800">
            {events.length}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <FaClock className="text-2xl text-yellow-500" />
          <p className="mt-3 text-sm text-gray-500">Scheduled Events</p>
          <h2 className="mt-1 text-2xl font-bold text-yellow-600">
            {scheduledCount}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <FaUsers className="text-2xl text-green-500" />
          <p className="mt-3 text-sm text-gray-500">Total Participants</p>
          <h2 className="mt-1 text-2xl font-bold text-green-600">
            {totalParticipants}
          </h2>
          <p className="mt-1 text-xs text-gray-400">
            {completedCount} completed events
          </p>
        </div>
      </div>

      {/* Event List */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Selection Events
            </h2>
            <p className="text-sm text-gray-500">
              Manage examination and interview schedules.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search event..."
                className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
              />
            </div>

            <div className="relative">
              <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border py-2 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-262.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4">Event ID</th>
                <th className="px-5 py-4">Event Title</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Date & Time</th>
                <th className="px-5 py-4">Participants</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredEvents.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-blue-700">
                    {event.id}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">{event.title}</p>
                    <p className="text-xs text-gray-500">{event.circular}</p>
                  </td>
                  <td className="px-5 py-4">{event.type}</td>
                  <td className="px-5 py-4">
                    <p>{event.date}</p>
                    <p className="text-xs text-gray-500">{event.time}</p>
                  </td>
                  <td className="px-5 py-4">{event.applicants.length}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        event.status === "Scheduled"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {event.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => openApplicantRecords(event)}
                        title="Manage Participants"
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <FaEye />
                      </button>

                      {event.status === "Scheduled" && (
                        <>
                          <button
                            onClick={() => openEditForm(event)}
                            title="Edit Event"
                            className="rounded-lg bg-yellow-50 p-2 text-yellow-600 hover:bg-yellow-100"
                          >
                            <FaEdit />
                          </button>

                          <button
                            onClick={() => markEventCompleted(event.id)}
                            title="Mark Completed"
                            className="rounded-lg bg-green-50 p-2 text-green-600 hover:bg-green-100"
                          >
                            <FaCheckCircle />
                          </button>

                          <button
                            onClick={() => deleteEvent(event.id)}
                            title="Delete Event"
                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                          >
                            <FaTrash />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center text-gray-500">
                    No selection events found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Event Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
              <h2 className="text-lg font-bold text-gray-800">
                {editingId ? "Edit Selection Event" : "Create Selection Event"}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-xl text-gray-500"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Event Title *
                </label>
                <input
                  required
                  value={formData.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                  placeholder="Enter event title"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Recruitment Circular *
                  </label>
                  <select
                    required
                    value={formData.circular}
                    onChange={(e) => {
                      const circular = e.target.value;
                      const selected = shortlistedApplicants.find(
                        (item) => item.circular === circular
                      );

                      updateField("circular", circular);
                      updateField(
                        "department",
                        selected?.department || ""
                      );
                      setSelectedApplicantIds([]);
                    }}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  >
                    <option value="">Select Circular</option>
                    {[...new Set(shortlistedApplicants.map((item) => item.circular))].map(
                      (circular) => (
                        <option key={circular} value={circular}>
                          {circular}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Department
                  </label>
                  <input
                    readOnly
                    value={formData.department}
                    className="w-full rounded-lg border bg-gray-50 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Event Type *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => updateField("type", e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                >
                  <option>Written Examination</option>
                  <option>Practical Examination</option>
                  <option>Interview</option>
                  <option>Written Examination and Interview</option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Event Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={formData.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Event Time *
                  </label>
                  <input
                    required
                    type="time"
                    value={formData.time}
                    onChange={(e) => updateField("time", e.target.value)}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Location / Venue *
                </label>
                <input
                  required
                  value={formData.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                  placeholder="Enter examination or interview venue"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select Shortlisted Applicants *
                </label>

                {!formData.circular ? (
                  <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-500">
                    Select a recruitment circular first.
                  </p>
                ) : availableApplicants.length === 0 &&
                  selectedApplicantIds.length === 0 ? (
                  <p className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700">
                    No available shortlisted applicants for this circular.
                  </p>
                ) : (
                  <div className="max-h-48 space-y-2 overflow-y-auto rounded-lg border p-3">
                    {[
                      ...availableApplicants,
                      ...shortlistedApplicants.filter((applicant) =>
                        selectedApplicantIds.includes(applicant.id)
                      ),
                    ]
                      .filter(
                        (applicant, index, array) =>
                          array.findIndex((item) => item.id === applicant.id) === index
                      )
                      .map((applicant) => (
                        <label
                          key={applicant.id}
                          className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-gray-50"
                        >
                          <input
                            type="checkbox"
                            checked={selectedApplicantIds.includes(applicant.id)}
                            onChange={(e) => {
                              setSelectedApplicantIds((previous) =>
                                e.target.checked
                                  ? [...previous, applicant.id]
                                  : previous.filter((id) => id !== applicant.id)
                              );
                            }}
                          />
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              {applicant.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {applicant.id}
                            </p>
                          </div>
                        </label>
                      ))}
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t bg-white pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border px-5 py-2 text-sm text-gray-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {editingId ? "Update Event" : "Create Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Participant Management Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Participant Management
                </h2>
                <p className="text-xs text-gray-500">{selectedEvent.title}</p>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="text-xl text-gray-500"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
                Update participant attendance, score and remarks for this event.
              </div>

              {applicantRecords.map((applicant) => (
                <div
                  key={applicant.id}
                  className="space-y-3 rounded-lg border p-4"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {applicant.name}
                    </p>
                    <p className="text-xs text-gray-500">{applicant.id}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-600">
                        Attendance
                      </label>
                      <select
                        value={applicant.attendance}
                        onChange={(e) =>
                          updateApplicantRecord(
                            applicant.id,
                            "attendance",
                            e.target.value
                          )
                        }
                        className="w-full rounded-lg border px-3 py-2 text-sm"
                      >
                        <option>Not Marked</option>
                        <option>Present</option>
                        <option>Absent</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-600">
                        Score
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={applicant.score}
                        onChange={(e) =>
                          updateApplicantRecord(
                            applicant.id,
                            "score",
                            e.target.value
                          )
                        }
                        placeholder="Enter score"
                        className="w-full rounded-lg border px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-600">
                      Remarks
                    </label>
                    <textarea
                      rows="2"
                      value={applicant.remarks}
                      onChange={(e) =>
                        updateApplicantRecord(
                          applicant.id,
                          "remarks",
                          e.target.value
                        )
                      }
                      placeholder="Add participant remarks..."
                      className="w-full rounded-lg border p-3 text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t bg-white p-5 sm:flex-row sm:justify-end">
              <button
                onClick={() => setSelectedEvent(null)}
                className="rounded-lg border px-5 py-2 text-sm text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={saveApplicantRecords}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Save Records
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectionEventManagement;
