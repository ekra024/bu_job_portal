
import { useState } from "react";
import {
  FaTools,
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
} from "react-icons/fa";

const Skills = () => {
  const [skills, setSkills] = useState([]);

  const [formData, setFormData] = useState({
    skillName: "",
    skillType: "",
    proficiencyLevel: "",
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      skillName: "",
      skillType: "",
      proficiencyLevel: "",
    });

    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setSkills((prev) =>
        prev.map((skill) =>
          skill.id === editingId
            ? { ...skill, ...formData }
            : skill
        )
      );
    } else {
      const newSkill = {
        id: Date.now(),
        ...formData,
      };

      setSkills((prev) => [...prev, newSkill]);
    }

    resetForm();
  };

  const handleEdit = (skill) => {
    setFormData({
      skillName: skill.skillName,
      skillType: skill.skillType,
      proficiencyLevel: skill.proficiencyLevel,
    });

    setEditingId(skill.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this skill?"
    );

    if (confirmDelete) {
      setSkills((prev) =>
        prev.filter((skill) => skill.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }
    }
  };

  const proficiencyStyles = {
    Beginner: "bg-blue-100 text-blue-700",
    Intermediate: "bg-amber-100 text-amber-700",
    Advanced: "bg-purple-100 text-purple-700",
    Expert: "bg-green-100 text-green-700",
  };

  return (
    <div className="mx-auto max-w-6xl">
      {/* Page Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Skills Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Add and manage your skills and proficiency levels.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-700">
          <FaTools />
        </div>
      </div>

      {/* Skill Form */}
      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              {editingId !== null ? "Update Skill" : "Add New Skill"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter your skill information below.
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
            {/* Skill Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Skill Name *
              </label>

              <input
                type="text"
                name="skillName"
                value={formData.skillName}
                onChange={handleChange}
                placeholder="e.g. JavaScript, Communication"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Skill Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Skill Type *
              </label>

              <input
                type="text"
                name="skillType"
                value={formData.skillType}
                onChange={handleChange}
                placeholder="e.g. Technical, Soft Skill"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Proficiency Level */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Proficiency Level *
              </label>

              <select
                name="proficiencyLevel"
                value={formData.proficiencyLevel}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select proficiency level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              <FaPlus />
              {editingId !== null ? "Update Skill" : "Add Skill"}
            </button>
          </div>
        </form>
      </section>

      {/* Skills List */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              My Skills
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your saved skills and proficiency levels.
            </p>
          </div>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            {skills.length} Skills
          </span>
        </div>

        {skills.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-slate-200 px-5 py-12 text-center">
            <FaTools className="mx-auto text-4xl text-slate-300" />

            <h3 className="mt-4 font-semibold text-slate-700">
              No Skills Added Yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Add your skills to complete your applicant profile.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      {skill.skillName}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {skill.skillType}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(skill)}
                      className="rounded-lg bg-blue-50 p-2.5 text-blue-700 transition hover:bg-blue-100"
                      aria-label="Edit skill"
                    >
                      <FaEdit />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(skill.id)}
                      className="rounded-lg bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100"
                      aria-label="Delete skill"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                      proficiencyStyles[skill.proficiencyLevel] ||
                      "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {skill.proficiencyLevel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Demo Notice */}
      <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-xs leading-5 text-blue-800">
          Skills are currently managed using temporary frontend state.
          Saved information will be connected to the database during
          backend integration.
        </p>
      </div>
    </div>
  );
};

export default Skills;
