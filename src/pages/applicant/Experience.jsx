
import { useState } from "react";
import {
  FaBriefcase,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaFileUpload,
} from "react-icons/fa";

const initialForm = {
  organization: "",
  designation: "",
  startDate: "",
  endDate: "",
  responsibilities: "",
  certificate: null,
};

const Experience = () => {
  const [experienceList, setExperienceList] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const labelClass = "text-sm font-semibold text-slate-700";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleCertificate = (e) => {
    const file = e.target.files[0];

    if (file) {
      setForm((previous) => ({
        ...previous,
        certificate: file,
      }));
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRecord = {
      ...form,
      id: editingId ?? Date.now(),
    };

    if (editingId) {
      setExperienceList((previous) =>
        previous.map((item) =>
          item.id === editingId ? newRecord : item
        )
      );
    } else {
      setExperienceList((previous) => [...previous, newRecord]);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      organization: item.organization,
      designation: item.designation,
      startDate: item.startDate,
      endDate: item.endDate,
      responsibilities: item.responsibilities,
      certificate: item.certificate,
    });

    setEditingId(item.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this experience record?"
    );

    if (!confirmed) return;

    setExperienceList((previous) =>
      previous.filter((item) => item.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
            <FaBriefcase />
          </div>

          <h1 className="text-2xl font-bold text-slate-800">
            Professional Experience
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Add and manage your professional work experience.
          </p>
        </div>

        {/* Add / Edit Form */}
        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-800">
              {editingId
                ? "Edit Experience Record"
                : "Add Experience Record"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter your organization and employment details.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className={labelClass}>Organization *</label>
                <input
                  type="text"
                  name="organization"
                  value={form.organization}
                  onChange={handleChange}
                  placeholder="Enter organization name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Designation *</label>
                <input
                  type="text"
                  name="designation"
                  value={form.designation}
                  onChange={handleChange}
                  placeholder="Enter your designation"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Start Date *</label>
                <input
                  type="date"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={form.endDate}
                  onChange={handleChange}
                  min={form.startDate || undefined}
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>
                  Responsibilities *
                </label>

                <textarea
                  name="responsibilities"
                  value={form.responsibilities}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your responsibilities..."
                  className={inputClass}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>
                  Experience Certificate
                </label>

                <label className="mt-2 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 transition hover:border-blue-500 hover:bg-blue-50">
                  <FaFileUpload className="text-lg text-blue-700" />

                  <span className="min-w-0 flex-1 truncate">
                    {form.certificate
                      ? form.certificate.name
                      : "Choose experience certificate"}
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleCertificate}
                    className="hidden"
                  />
                </label>

                <p className="mt-2 text-xs text-slate-400">
                  PDF, JPG or PNG files.
                </p>
              </div>

            </div>

            {/* Form Actions */}
            <div className="mt-7 flex flex-wrap justify-end gap-3">
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <FaTimes /> Cancel
                </button>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                {editingId ? <FaSave /> : <FaPlus />}
                {editingId ? "Update Record" : "Add Experience"}
              </button>
            </div>
          </form>
        </section>

        {/* Experience Records */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                My Experience Records
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your saved professional experience.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
              {experienceList.length} Records
            </span>
          </div>

          {experienceList.length === 0 ? (
            <div className="py-12 text-center">
              <FaBriefcase className="mx-auto text-4xl text-slate-300" />

              <h3 className="mt-4 font-semibold text-slate-700">
                No Experience Records Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Add your professional experience using the form above.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {experienceList.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 p-5 transition hover:border-blue-200"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex min-w-0 gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-700">
                        <FaBriefcase />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-800">
                          {item.designation}
                        </h3>

                        <p className="mt-1 text-sm text-slate-600">
                          {item.organization}
                        </p>

                        <div className="mt-3 space-y-2 text-sm text-slate-500">
                          <p>
                            <span className="font-semibold">Start Date:</span>{" "}
                            {item.startDate}
                          </p>

                          <p>
                            <span className="font-semibold">End Date:</span>{" "}
                            {item.endDate || "Not specified"}
                          </p>

                          <div>
                            <p className="font-semibold">Responsibilities:</p>
                            <p className="mt-1 whitespace-pre-line">
                              {item.responsibilities}
                            </p>
                          </div>

                          {item.certificate && (
                            <p className="break-all text-blue-700">
                              Certificate: {item.certificate.name}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        aria-label="Edit experience record"
                        className="rounded-lg bg-blue-50 p-3 text-blue-700 hover:bg-blue-100"
                      >
                        <FaEdit />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label="Delete experience record"
                        className="rounded-lg bg-red-50 p-3 text-red-600 hover:bg-red-100"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Demo Notice */}
        <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
          Demonstration mode: Experience records are currently stored in
          temporary frontend state. They will be saved permanently after
          backend integration.
        </div>

      </div>
    </div>
  );
};

export default Experience;
