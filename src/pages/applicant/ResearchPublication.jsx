
import { useState } from "react";
import {
  FaBook,
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaFileUpload,
} from "react-icons/fa";

const initialForm = {
  title: "",
  type: "",
  journalConference: "",
  publicationDate: "",
  description: "",
  document: null,
};

const ResearchPublication = () => {
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFormData((prev) => ({
        ...prev,
        document: file,
      }));
    }
  };

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setRecords((prev) =>
        prev.map((record) =>
          record.id === editingId
            ? { ...record, ...formData }
            : record
        )
      );
    } else {
      const newRecord = {
        id: Date.now(),
        ...formData,
      };

      setRecords((prev) => [...prev, newRecord]);
    }

    resetForm();
  };

  const handleEdit = (record) => {
    setFormData({
      title: record.title,
      type: record.type,
      journalConference: record.journalConference,
      publicationDate: record.publicationDate,
      description: record.description,
      document: record.document,
    });

    setEditingId(record.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmed) return;

    setRecords((prev) =>
      prev.filter((record) => record.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      {/* Page Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Research & Publication
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Add and manage your research and publication information.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-700">
          <FaBook />
        </div>
      </div>

      {/* Form */}
      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              {editingId !== null
                ? "Update Research / Publication"
                : "Add Research / Publication"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter your research or publication details.
            </p>
          </div>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700"
            >
              <FaTimes />
              Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Title *
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter research or publication title"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Type *
              </label>

              <input
                type="text"
                name="type"
                value={formData.type}
                onChange={handleChange}
                placeholder="Enter research/publication type"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Journal or Conference */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Journal or Conference *
              </label>

              <input
                type="text"
                name="journalConference"
                value={formData.journalConference}
                onChange={handleChange}
                placeholder="Enter journal or conference name"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Publication Date */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Publication Date *
              </label>

              <input
                type="date"
                name="publicationDate"
                value={formData.publicationDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Document */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Associated Document
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 px-4 py-3 transition hover:border-blue-500 hover:bg-blue-50">
                <FaFileUpload className="text-xl text-blue-600" />

                <span className="min-w-0 flex-1 truncate text-sm text-slate-600">
                  {formData.document
                    ? formData.document.name
                    : "Choose document (optional)"}
                </span>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-xs text-slate-400">
                PDF, DOC or DOCX files.
              </p>
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write a brief description of your research or publication..."
                rows={4}
                required
                className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              <FaPlus />
              {editingId !== null ? "Update Record" : "Add Record"}
            </button>
          </div>
        </form>
      </section>

      {/* Records List */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              My Research & Publications
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your saved research and publication records.
            </p>
          </div>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            {records.length} Records
          </span>
        </div>

        {records.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-slate-200 px-5 py-12 text-center">
            <FaBook className="mx-auto text-4xl text-slate-300" />

            <h3 className="mt-4 font-semibold text-slate-700">
              No Research or Publication Added Yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Add your research and publication information here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {records.map((record) => (
              <div
                key={record.id}
                className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-slate-800">
                      {record.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-blue-700">
                      {record.type}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(record)}
                      className="rounded-lg bg-blue-50 p-2.5 text-blue-700 hover:bg-blue-100"
                      aria-label="Edit record"
                    >
                      <FaEdit />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(record.id)}
                      className="rounded-lg bg-red-50 p-2.5 text-red-600 hover:bg-red-100"
                      aria-label="Delete record"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-400">
                      Journal / Conference
                    </p>

                    <p className="mt-1 font-medium text-slate-700">
                      {record.journalConference}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Publication Date
                    </p>

                    <p className="mt-1 font-medium text-slate-700">
                      {record.publicationDate}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-400">
                    Description
                  </p>

                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                    {record.description}
                  </p>
                </div>

                {record.document && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-blue-700">
                    <FaFileUpload />
                    <span className="break-all">
                      {record.document.name}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Demo Notice */}
      <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-xs leading-5 text-blue-800">
          Research and publication records are currently managed using
          temporary frontend state. Database storage and document upload
          will be implemented during backend integration.
        </p>
      </div>
    </div>
  );
};

export default ResearchPublication;
