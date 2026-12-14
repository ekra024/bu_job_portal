
import { useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaGraduationCap,
  FaCalendarAlt,
  FaBuilding,
  FaClock,
  FaCertificate,
} from "react-icons/fa";

const Training = () => {
  const [trainingList, setTrainingList] = useState([]);

  const [form, setForm] = useState({
    trainingName: "",
    organization: "",
    duration: "",
    completionDate: "",
    certificate: null,
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCertificate = (e) => {
    setForm((prev) => ({
      ...prev,
      certificate: e.target.files[0] || null,
    }));
  };

  const resetForm = () => {
    setForm({
      trainingName: "",
      organization: "",
      duration: "",
      completionDate: "",
      certificate: null,
    });

    setEditingId(null);

    const fileInput = document.getElementById("training-certificate");
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setTrainingList((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...form, id: editingId }
            : item
        )
      );
    } else {
      setTrainingList((prev) => [
        ...prev,
        {
          ...form,
          id: Date.now(),
        },
      ]);
    }

    resetForm();
  };

  const handleEdit = (training) => {
    setForm({
      trainingName: training.trainingName,
      organization: training.organization,
      duration: training.duration,
      completionDate: training.completionDate,
      certificate: training.certificate,
    });

    setEditingId(training.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this training record?"
    );

    if (!confirmed) return;

    setTrainingList((prev) =>
      prev.filter((item) => item.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="p-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Training Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Add and manage your professional training records.
        </p>
      </div>

      {/* Training Form */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
            <FaGraduationCap size={20} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {editingId ? "Edit Training" : "Add Training"}
            </h2>

            <p className="text-sm text-gray-500">
              Enter your training information below.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            {/* Training Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Training Name *
              </label>

              <input
                type="text"
                name="trainingName"
                value={form.trainingName}
                onChange={handleChange}
                placeholder="Enter training name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Organization */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Organization *
              </label>

              <input
                type="text"
                name="organization"
                value={form.organization}
                onChange={handleChange}
                placeholder="Enter organization name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Duration *
              </label>

              <input
                type="text"
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="Example: 3 Months"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Completion Date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Completion Date *
              </label>

              <input
                type="date"
                name="completionDate"
                value={form.completionDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Certificate */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Supporting Certificate
              </label>

              <input
                id="training-certificate"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleCertificate}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm"
              />

              <p className="mt-1 text-xs text-gray-500">
                Accepted formats: PDF, JPG, JPEG, PNG.
              </p>

              {form.certificate && (
                <p className="mt-2 text-sm text-green-700">
                  Selected: {form.certificate.name}
                </p>
              )}
            </div>
          </div>

          {/* Form Buttons */}
          <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-medium text-white hover:bg-blue-800"
            >
              <FaPlus />
              {editingId ? "Update Training" : "Add Training"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Training Records */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">
            Training Records
          </h2>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            {trainingList.length} Records
          </span>
        </div>

        {trainingList.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 py-12 text-center">
            <FaGraduationCap className="mx-auto mb-3 text-4xl text-gray-300" />

            <h3 className="font-semibold text-gray-700">
              No Training Records Found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Add your training information using the form above.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {trainingList.map((training) => (
              <div
                key={training.id}
                className="rounded-lg border border-gray-200 p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {training.trainingName}
                    </h3>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
                      <span className="flex items-center gap-2">
                        <FaBuilding className="text-blue-600" />
                        {training.organization}
                      </span>

                      <span className="flex items-center gap-2">
                        <FaClock className="text-blue-600" />
                        {training.duration}
                      </span>

                      <span className="flex items-center gap-2">
                        <FaCalendarAlt className="text-blue-600" />
                        {training.completionDate}
                      </span>
                    </div>

                    {training.certificate && (
                      <p className="flex items-center gap-2 text-sm text-green-700">
                        <FaCertificate />
                        {training.certificate.name}
                      </p>
                    )}
                  </div>

                  <div className="flex h-fit gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(training)}
                      className="rounded-lg bg-blue-50 p-3 text-blue-700 hover:bg-blue-100"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(training.id)}
                      className="rounded-lg bg-red-50 p-3 text-red-600 hover:bg-red-100"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-center text-xs text-gray-400">
        Demo interface: Training records are currently stored in frontend
        state. Database integration will be implemented later.
      </p>
    </div>
  );
};

export default Training;
