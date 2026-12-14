
import { useMemo, useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTimes,
  FaSave,
  FaBullhorn,
  FaEye,
  FaArchive,
  FaLock,
  FaGlobe,
  FaFileAlt,
} from "react-icons/fa";
import { sampleCirculars } from "../../data/circulars";

const emptyForm = {
  title: "",
  designation: "",
  department: "",
  type: "Teaching Position",
  salary: "",
  numberOfPositions: "",
  applicationStartDate: "",
  deadline: "",
  description: "",
  eligibility: "",
  applicationFee: "",
};

const RecruitmentCircularManagement = () => {
  const [circulars, setCirculars] = useState(
    sampleCirculars.map((circular) => ({
      ...circular,
      status: circular.status || "Draft",
      published: circular.published || false,
    }))
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredCirculars = useMemo(() => {
    return circulars.filter((circular) => {
      const matchesSearch = [
        circular.title,
        circular.designation,
        circular.department,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || circular.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [circulars, searchTerm, statusFilter]);

  const totalCirculars = circulars.length;
  const publishedCount = circulars.filter(
    (item) => item.published
  ).length;
  const draftCount = circulars.filter(
    (item) => item.status === "Draft"
  ).length;
  const closedCount = circulars.filter(
    (item) => item.status === "Closed"
  ).length;

  const openCreateModal = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (circular) => {
    setEditingId(circular.id);

    setFormData({
      title: circular.title || "",
      designation: circular.designation || "",
      department: circular.department || "",
      type: circular.type || "Teaching Position",
      salary: circular.salary || "",
      numberOfPositions: circular.numberOfPositions || "",
      applicationStartDate: circular.applicationStartDate || "",
      deadline: circular.deadline || "",
      description: circular.description || "",
      eligibility: Array.isArray(circular.eligibility)
        ? circular.eligibility.join("\n")
        : circular.eligibility || "",
      applicationFee: circular.applicationFee?.amount || "",
    });

    setError("");
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.title.trim() ||
      !formData.designation.trim() ||
      !formData.department.trim() ||
      !formData.deadline
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const updatedCircular = {
      title: formData.title.trim(),
      designation: formData.designation.trim(),
      department: formData.department.trim(),
      type: formData.type,
      salary: formData.salary,
      numberOfPositions: formData.numberOfPositions,
      applicationStartDate: formData.applicationStartDate,
      deadline: formData.deadline,
      description: formData.description,
      eligibility: formData.eligibility
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      applicationFee: {
        required: Number(formData.applicationFee) > 0,
        amount: Number(formData.applicationFee) || null,
        instructions: "",
      },
    };

    if (editingId !== null) {
      setCirculars((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...updatedCircular }
            : item
        )
      );
    } else {
      const newCircular = {
        id: Date.now(),
        slug: `recruitment-${Date.now()}`,
        ...updatedCircular,
        status: "Draft",
        published: false,
        requiredDocuments: [],
        applicationInstructions: [],
        attachment: null,
      };

      setCirculars((prev) => [newCircular, ...prev]);
    }

    setShowModal(false);
    setFormData(emptyForm);
    setEditingId(null);
  };

  const updateCircularStatus = (id, status) => {
    setCirculars((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              published: status === "Open",
            }
          : item
      )
    );
  };

  const getStatusStyle = (status) => {
    const styles = {
      Open: "bg-green-100 text-green-700",
      Draft: "bg-gray-100 text-gray-700",
      Closed: "bg-red-100 text-red-700",
      Archived: "bg-amber-100 text-amber-700",
    };

    return styles[status] || styles.Draft;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Recruitment Circular Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create, manage, publish and monitor recruitment circulars.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          <FaPlus />
          Create Circular
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Circulars",
            value: totalCirculars,
            icon: <FaFileAlt />,
            color: "bg-blue-100 text-blue-700",
          },
          {
            title: "Published",
            value: publishedCount,
            icon: <FaGlobe />,
            color: "bg-green-100 text-green-700",
          },
          {
            title: "Draft",
            value: draftCount,
            icon: <FaEdit />,
            color: "bg-gray-100 text-gray-700",
          },
          {
            title: "Closed",
            value: closedCount,
            icon: <FaLock />,
            color: "bg-red-100 text-red-700",
          },
        ].map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-800">
                  {stat.value}
                </h2>
              </div>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${stat.color}`}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, designation or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
          >
            <option value="All">All Status</option>
            <option value="Open">Published</option>
            <option value="Draft">Draft</option>
            <option value="Closed">Closed</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Circular List */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-800">
            Recruitment Circulars
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredCirculars.length} of {totalCirculars} circulars
          </p>
        </div>

        {filteredCirculars.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FaBullhorn className="mx-auto text-4xl text-gray-300" />
            <h3 className="mt-4 font-semibold text-gray-700">
              No circular found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-212.5 text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Circular Information</th>
                  <th className="px-5 py-4">Department</th>
                  <th className="px-5 py-4">Deadline</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCirculars.map((circular) => (
                  <tr key={circular.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {circular.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {circular.designation} · {circular.type}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {circular.department}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {circular.deadline || "Not specified"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          circular.status
                        )}`}
                      >
                        {circular.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openEditModal(circular)}
                          title="Edit circular"
                          className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                        >
                          <FaEdit />
                        </button>

                        {circular.status === "Draft" && (
                          <button
                            onClick={() =>
                              updateCircularStatus(circular.id, "Open")
                            }
                            title="Publish circular"
                            className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100"
                          >
                            <FaGlobe />
                          </button>
                        )}

                        {circular.status === "Open" && (
                          <button
                            onClick={() =>
                              updateCircularStatus(circular.id, "Closed")
                            }
                            title="Close circular"
                            className="rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100"
                          >
                            <FaLock />
                          </button>
                        )}

                        {circular.status !== "Archived" && (
                          <button
                            onClick={() =>
                              updateCircularStatus(circular.id, "Archived")
                            }
                            title="Archive circular"
                            className="rounded-lg bg-amber-50 p-2 text-amber-700 hover:bg-amber-100"
                          >
                            <FaArchive />
                          </button>
                        )}

                        {circular.status === "Archived" && (
                          <button
                            onClick={() =>
                              updateCircularStatus(circular.id, "Draft")
                            }
                            title="Restore as draft"
                            className="rounded-lg bg-gray-100 p-2 text-gray-700 hover:bg-gray-200"
                          >
                            <FaEye />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {editingId !== null
                    ? "Edit Recruitment Circular"
                    : "Create Recruitment Circular"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Enter the recruitment information below.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Job Title *
                  </label>
                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Lecturer Recruitment"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Designation *
                  </label>
                  <input
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="e.g. Lecturer"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Department *
                  </label>
                  <input
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="e.g. Department of CSE"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Job Category
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  >
                    <option>Teaching Position</option>
                    <option>Administrative Position</option>
                    <option>Office Assistant</option>
                    <option>Technical Position</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Salary Information
                  </label>
                  <input
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="Optional"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Number of Positions
                  </label>
                  <input
                    type="number"
                    min="1"
                    name="numberOfPositions"
                    value={formData.numberOfPositions}
                    onChange={handleChange}
                    placeholder="Optional"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Application Start Date
                  </label>
                  <input
                    type="date"
                    name="applicationStartDate"
                    value={formData.applicationStartDate}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Application Deadline *
                  </label>
                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Application Fee (BDT)
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="applicationFee"
                    value={formData.applicationFee}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Job Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Write the recruitment description..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Eligibility Criteria
                </label>
                <textarea
                  name="eligibility"
                  value={formData.eligibility}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Write one eligibility criterion per line..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <FaSave />
                  {editingId !== null ? "Update Circular" : "Save as Draft"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500">
        Demo mode: circular changes are currently stored in frontend state.
        Database persistence and publication permissions will be implemented
        during backend integration.
      </p>
    </div>
  );
};

export default RecruitmentCircularManagement;
