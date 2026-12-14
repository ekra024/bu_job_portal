
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaBriefcase,
  FaCalendarAlt,
  FaArrowRight,
  FaFilter,
} from "react-icons/fa";
import { sampleCirculars } from "../../data/circulars";

const RecruitmentCirculars = () => {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
 console.log(sampleCirculars) 

  const departments = [
    ...new Set(sampleCirculars.map((item) => item.department)),
  ];

  const categories = [
    ...new Set(sampleCirculars.map((item) => item.type)),
  ];

  const filteredCirculars = useMemo(() => {
    return sampleCirculars.filter((circular) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        circular.title.toLowerCase().includes(keyword) ||
        circular.designation.toLowerCase().includes(keyword) ||
        circular.department.toLowerCase().includes(keyword);

      const matchesDepartment =
        !department || circular.department === department;

      const matchesCategory =
        !category || circular.type === category;

      const matchesStatus =
        !status || circular.status === status;

      return (
        circular.published &&
        matchesSearch &&
        matchesDepartment &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [search, department, category, status]);

  const clearFilters = () => {
    setSearch("");
    setDepartment("");
    setCategory("");
    setStatus("");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Page Header */}
      <section className="bg-linear-to-br from-blue-950 via-blue-800 to-blue-700 px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 font-semibold text-blue-200">
            CAREER OPPORTUNITIES
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Recruitment Circulars
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-blue-100">
            Explore published recruitment circulars and find
            suitable career opportunities at the University of Barishal.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center gap-3">
            <FaFilter className="text-xl text-blue-700" />
            <h2 className="text-xl font-bold text-gray-900">
              Search and Filter Circulars
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {/* Keyword Search */}
            <div className="lg:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Search by Keyword
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-4 py-3 focus-within:border-blue-600">
                <FaSearch className="text-gray-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search position or department..."
                  className="w-full text-sm outline-none"
                />
              </div>
            </div>

            {/* Department Filter */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Department
              </label>

              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-blue-600"
              >
                <option value="">All Departments</option>

                {departments.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Job Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-blue-600"
              >
                <option value="">All Categories</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Status Filter and Clear */}
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div className="w-full sm:max-w-xs">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Circular Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-blue-600"
              >
                <option value="">All Statuses</option>
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
                <option value="Upcoming">Upcoming</option>
              </select>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-blue-700 hover:text-blue-700"
            >
              Clear Filters
            </button>

          </div>
        </div>

        {/* Circular Results */}
        <div className="mt-12">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-gray-900">
              Available Opportunities
            </h2>

            <p className="text-sm text-gray-500">
              {filteredCirculars.length} circular(s) found
            </p>
          </div>

          {filteredCirculars.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {filteredCirculars.map((circular) => (
                <div
                  key={circular.id}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="flex items-start justify-between gap-3">

                    <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                      <FaBriefcase size={22} />
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        circular.status === "Open"
                          ? "bg-green-50 text-green-700"
                          : circular.status === "Closed"
                            ? "bg-red-50 text-red-700"
                            : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {circular.status}
                    </span>

                  </div>

                  <h3 className="mt-6 text-xl font-bold text-gray-900">
                    {circular.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {circular.department}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-gray-100 pt-5">

                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Designation:</span>{" "}
                      {circular.designation}
                    </p>

                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Category:</span>{" "}
                      {circular.type}
                    </p>

                    <p className="flex items-center gap-2 text-sm text-gray-600">
                      <FaCalendarAlt className="text-blue-600" />
                      {circular.deadline}
                    </p>

                  </div>

                  <Link
                    to={`/circulars/${circular.slug}`}
                    className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white transition hover:bg-blue-800"
                  >
                    View Details <FaArrowRight size={13} />
                  </Link>

                </div>
              ))}

            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
              <FaSearch className="mx-auto text-4xl text-gray-300" />

              <h3 className="mt-5 text-xl font-bold text-gray-800">
                No Circulars Found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                No recruitment circular matches your search or filters.
                Try changing your search criteria.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default RecruitmentCirculars;
