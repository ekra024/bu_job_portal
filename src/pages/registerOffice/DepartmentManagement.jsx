
import { useState } from "react";
import {
  FaBuilding,
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSave,
} from "react-icons/fa";

const initialDepartments = [
  {
    id: 1,
    name: "Computer Science and Engineering",
    code: "CSE",
    description: "Department of Computer Science and Engineering.",
  },
  {
    id: 2,
    name: "Mathematics",
    code: "MATH",
    description: "Department of Mathematics.",
  },
  {
    id: 3,
    name: "Botany",
    code: "BOT",
    description: "Department of Botany.",
  },
];

const emptyForm = {
  name: "",
  code: "",
  description: "",
};

const DepartmentManagement = () => {
  const [departments, setDepartments] = useState(initialDepartments);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredDepartments = departments.filter((department) =>
    `${department.name} ${department.code}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "code" ? value.toUpperCase() : value,
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (department) => {
    setEditingId(department.id);
    setFormData({
      name: department.name,
      code: department.code,
      description: department.description,
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const normalizedCode = formData.code.trim().toUpperCase();

    const duplicateCode = departments.some(
      (department) =>
        department.code.toLowerCase() === normalizedCode.toLowerCase() &&
        department.id !== editingId
    );

    if (duplicateCode) {
      alert("This department code already exists.");
      return;
    }

    const departmentData = {
      id: editingId ?? Date.now(),
      name: formData.name.trim(),
      code: normalizedCode,
      description: formData.description.trim(),
    };

    if (editingId) {
      setDepartments((prev) =>
        prev.map((department) =>
          department.id === editingId ? departmentData : department
        )
      );
    } else {
      setDepartments((prev) => [...prev, departmentData]);
    }

    closeForm();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmed) return;

    setDepartments((prev) =>
      prev.filter((department) => department.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="p-4 sm:p-6 lg:p-8">

        {/* Page Header */}
        <section className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
              <FaBuilding />
              Register Office
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
              Department Management
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Manage university department information centrally for
              recruitment and departmental user assignments.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            <FaPlus />
            Add Department
          </button>
        </section>

        {/* Summary */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-100 p-4 text-blue-700">
              <FaBuilding className="text-2xl" />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total Departments
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-800">
                {departments.length.toString().padStart(2, "0")}
              </h2>
            </div>
          </div>
        </section>

        {/* Department List */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                University Departments
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                View and manage registered department records.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search department..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-162.5 text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Department Name</th>
                  <th className="px-5 py-4">Department Code</th>
                  <th className="px-5 py-4">Description</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredDepartments.length > 0 ? (
                  filteredDepartments.map((department) => (
                    <tr
                      key={department.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 font-semibold text-slate-700">
                        {department.name}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                          {department.code}
                        </span>
                      </td>

                      <td className="max-w-xs px-5 py-4 text-slate-500">
                        {department.description || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditForm(department)}
                            title="Edit Department"
                            className="rounded-lg bg-blue-50 p-2.5 text-blue-700 transition hover:bg-blue-100"
                          >
                            <FaEdit />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(department.id)}
                            title="Delete Department"
                            className="rounded-lg bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-5 py-12 text-center"
                    >
                      <FaBuilding className="mx-auto mb-3 text-3xl text-slate-300" />

                      <p className="font-semibold text-slate-600">
                        No departments found
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Try another search or add a new department.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-5 py-4">
            <p className="text-xs text-slate-500">
              Showing {filteredDepartments.length} of {departments.length} departments
            </p>
          </div>
        </section>

        {/* Add / Edit Department Form */}
        {showForm && (
          <div className="fixed inset-0 z-60 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
            <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-xl">

              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    {editingId ? "Edit Department" : "Add New Department"}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Enter the department information below.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                  aria-label="Close form"
                >
                  <FaTimes />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-5">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Department Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Computer Science and Engineering"
                    required
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Department Code *
                  </label>

                  <input
                    type="text"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                    placeholder="e.g. CSE"
                    required
                    maxLength={15}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm uppercase outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Department Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Write a short department description..."
                    className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeForm}
                    className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                  >
                    <FaSave />
                    {editingId ? "Update Department" : "Save Department"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        {/* Demo Notice */}
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-xs leading-5 text-blue-800">
            This page currently uses demonstration department records.
            Changes are stored temporarily in frontend state. Actual
            department records will be managed through the backend and
            MongoDB database.
          </p>
        </div>

      </main>
    </div>
  );
};

export default DepartmentManagement;
