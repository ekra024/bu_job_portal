
import { useState } from "react";
import {
  FaUserTie,
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const initialFormData = {
  name: "",
  designation: "",
  organization: "",
  relationship: "",
  email: "",
  phone: "",
  address: "",
};

const References = () => {
  const [references, setReferences] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setReferences((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...formData, id: editingId }
            : item
        )
      );
    } else {
      setReferences((prev) => [
        ...prev,
        { ...formData, id: Date.now() },
      ]);
    }

    resetForm();
  };

  const handleEdit = (reference) => {
    setFormData({
      name: reference.name,
      designation: reference.designation,
      organization: reference.organization,
      relationship: reference.relationship,
      email: reference.email,
      phone: reference.phone,
      address: reference.address,
    });

    setEditingId(reference.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this reference?"
    );

    if (confirmDelete) {
      setReferences((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Reference Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Add and manage your professional or academic references.
          </p>
        </div>

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <FaPlus />
            Add Reference
          </button>
        )}
      </div>

      {/* Reference Form */}
      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">
              {editingId ? "Update Reference" : "Add New Reference"}
            </h2>

            <button
              onClick={resetForm}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              type="button"
            >
              <FaTimes />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Reference Person Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Designation */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Designation *
                </label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="e.g. Professor"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Enter organization name"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Relationship */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Relationship *
                </label>
                <input
                  type="text"
                  name="relationship"
                  value={formData.relationship}
                  onChange={handleChange}
                  placeholder="e.g. Academic Advisor"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Address */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter full address"
                  rows="3"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                {editingId ? "Update Reference" : "Save Reference"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reference List */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          Your References ({references.length})
        </h2>

        {references.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
            <FaUserTie className="mx-auto mb-4 text-4xl text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-700">
              No References Added
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Add your academic or professional reference information.
            </p>

            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Add Your First Reference
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {references.map((reference) => (
              <div
                key={reference.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600">
                      <FaUserTie />
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {reference.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {reference.designation}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(reference)}
                      className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() => handleDelete(reference.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm text-gray-600">
                  <p>
                    <span className="font-medium text-gray-700">
                      Organization:
                    </span>{" "}
                    {reference.organization}
                  </p>

                  <p>
                    <span className="font-medium text-gray-700">
                      Relationship:
                    </span>{" "}
                    {reference.relationship}
                  </p>

                  <p className="flex items-center gap-2">
                    <FaEnvelope className="shrink-0 text-gray-400" />
                    {reference.email}
                  </p>

                  <p className="flex items-center gap-2">
                    <FaPhone className="shrink-0 text-gray-400" />
                    {reference.phone}
                  </p>

                  <p className="flex items-start gap-2">
                    <FaMapMarkerAlt className="mt-1 shrink-0 text-gray-400" />
                    {reference.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-gray-400">
        Demo mode: Reference information is currently stored in temporary
        frontend state. Backend integration will be added later.
      </p>
    </div>
  );
};

export default References;
