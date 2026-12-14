import {
  FaBullhorn,
  FaCalendarAlt,
  FaArrowRight,
  FaFileAlt,
} from "react-icons/fa";

export default function GeneralNotice() {
  return (
    <div>
      
{/* Notice / Recruitment Updates Section */}
<section id="notices" className="bg-gray-50 py-20">
  <div className="mx-auto max-w-7xl px-5 lg:px-8">

    <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
          Latest Announcements
        </span>

        <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
          Notice & Recruitment Updates
        </h2>

        <p className="max-w-2xl leading-7 text-gray-600">
          Stay informed about important recruitment announcements,
          examination schedules, interview updates, and published results.
        </p>
      </div>

      <button
        type="button"
        className="inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
      >
        View All Notices
        <FaArrowRight />
      </button>
    </div>

    <div className="grid gap-5 md:grid-cols-2">

      {/* Notice 1 */}
      <div className="flex gap-5 rounded-2xl border border-gray-200 bg-white p-6 transition hover:shadow-md">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
          <FaBullhorn />
        </div>

        <div>
          <span className="mb-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            Recruitment Notice
          </span>
          <h3 className="mb-2 text-lg font-bold text-gray-900">
            General Recruitment Announcement
          </h3>
          <p className="mb-3 text-sm leading-6 text-gray-600">
            Important recruitment-related announcements published
            by the University of Barishal.
          </p>
          <span className="text-xs text-gray-400">
            Demonstration notice
          </span>
        </div>
      </div>

      {/* Notice 2 */}
      <div className="flex gap-5 rounded-2xl border border-gray-200 bg-white p-6 transition hover:shadow-md">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-green-100 text-2xl text-green-700">
          <FaCalendarAlt />
        </div>

        <div>
          <span className="mb-2 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
            Examination
          </span>
          <h3 className="mb-2 text-lg font-bold text-gray-900">
            Examination Schedule Announcement
          </h3>
          <p className="mb-3 text-sm leading-6 text-gray-600">
            Public announcements regarding recruitment examination
            schedules and related information.
          </p>
          <span className="text-xs text-gray-400">
            Demonstration notice
          </span>
        </div>
      </div>

      {/* Notice 3 */}
      <div className="flex gap-5 rounded-2xl border border-gray-200 bg-white p-6 transition hover:shadow-md">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-2xl text-purple-700">
          <FaCalendarAlt />
        </div>

        <div>
          <span className="mb-2 inline-block rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
            Interview Update
          </span>
          <h3 className="mb-2 text-lg font-bold text-gray-900">
            Interview Schedule Announcement
          </h3>
          <p className="mb-3 text-sm leading-6 text-gray-600">
            Public information about interview schedules and
            recruitment-related updates.
          </p>
          <span className="text-xs text-gray-400">
            Demonstration notice
          </span>
        </div>
      </div>

      {/* Notice 4 */}
      <div className="flex gap-5 rounded-2xl border border-gray-200 bg-white p-6 transition hover:shadow-md">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl text-orange-700">
          <FaFileAlt />
        </div>

        <div>
          <span className="mb-2 inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
            Result Publication
          </span>
          <h3 className="mb-2 text-lg font-bold text-gray-900">
            Recruitment Result Announcement
          </h3>
          <p className="mb-3 text-sm leading-6 text-gray-600">
            Public announcements regarding the publication of
            recruitment examination and selection results.
          </p>
          <span className="text-xs text-gray-400">
            Demonstration notice
          </span>
        </div>
      </div>

    </div>

    <p className="mt-6 text-center text-xs text-gray-400">
      Note: The notices shown above are demonstration entries,
      not official University announcements.
    </p>

  </div>
</section>

    </div>
  )
}
