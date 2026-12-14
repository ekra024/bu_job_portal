
import { useState } from "react";
import {
  FaGraduationCap,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaFileUpload,
} from "react-icons/fa";

const initialForm = {
  degreeName: "",
  institution: "",
  subject: "",
  result: "",
  passingYear: "",
  certificate: null,
};

const Education = () => {
  const [educationList, setEducationList] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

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
      setEducationList((previous) =>
        previous.map((item) =>
          item.id === editingId ? newRecord : item
        )
      );
    } else {
      setEducationList((previous) => [...previous, newRecord]);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      degreeName: item.degreeName,
      institution: item.institution,
      subject: item.subject,
      result: item.result,
      passingYear: item.passingYear,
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
      "Are you sure you want to remove this education record?"
    );

    if (!confirmed) return;

    setEducationList((previous) =>
      previous.filter((item) => item.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const labelClass = "text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-slate-50 pt-5 sm:pt-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex items-center gap-5">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
            <FaGraduationCap />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
            Educational Qualifications
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Add and manage your academic qualifications and certificates.
          </p>
          </div>
        </div>

        {/* Add / Edit Form */}
        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-800">
              {editingId ? "Edit Education Record" : "Add Education Record"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter your academic information below.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className={labelClass}>Degree Name *</label>
                <input
                  type="text"
                  name="degreeName"
                  value={form.degreeName}
                  onChange={handleChange}
                  placeholder="e.g. B.Sc., M.Sc., HSC"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Institution *</label>
                <input
                  type="text"
                  name="institution"
                  value={form.institution}
                  onChange={handleChange}
                  placeholder="Enter institution name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Subject / Major *</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Computer Science"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Result *</label>
                <input
                  type="text"
                  name="result"
                  value={form.result}
                  onChange={handleChange}
                  placeholder="e.g. CGPA 3.75 / 4.00"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Passing Year *</label>
                <input
                  type="number"
                  name="passingYear"
                  value={form.passingYear}
                  onChange={handleChange}
                  placeholder="Enter passing year"
                  min="1900"
                  max="2100"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Certificate Document
                </label>

                <label className="mt-2 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 transition hover:border-blue-500 hover:bg-blue-50">
                  <FaFileUpload className="text-lg text-blue-700" />

                  <span className="min-w-0 flex-1 truncate">
                    {form.certificate
                      ? form.certificate.name
                      : "Choose certificate file"}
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
                {editingId ? "Update Record" : "Add Education"}
              </button>
            </div>
          </form>
        </section>

        {/* Education Records */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                My Education Records
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your saved academic qualifications.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
              {educationList.length} Records
            </span>
          </div>

          {educationList.length === 0 ? (
            <div className="py-12 text-center">
              <FaGraduationCap className="mx-auto text-4xl text-slate-300" />

              <h3 className="mt-4 font-semibold text-slate-700">
                No Education Records Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Add your educational qualifications using the form above.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {educationList.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 p-5 transition hover:border-blue-200"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-700">
                        <FaGraduationCap />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-800">
                          {item.degreeName}
                        </h3>

                        <p className="mt-1 text-sm text-slate-600">
                          {item.institution}
                        </p>

                        <div className="mt-3 space-y-1 text-sm text-slate-500">
                          <p>Subject: {item.subject}</p>
                          <p>Result: {item.result}</p>
                          <p>Passing Year: {item.passingYear}</p>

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
                        aria-label="Edit education record"
                        className="rounded-lg bg-blue-50 p-3 text-blue-700 hover:bg-blue-100"
                      >
                        <FaEdit />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label="Delete education record"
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
          Demonstration mode: Education records are currently stored in
          temporary frontend state. They will be saved permanently after
          backend integration.
        </div>

      </div>
    </div>
  );
};

export default Education;
