import {
  FaUserCircle,
  FaCheckCircle,
  FaClipboardCheck,
  FaBell,
  FaFileAlt,
} from "react-icons/fa";

export default function FeatureSection() {
  return (
    <div>
      
{/* System Features Section */}
<section className="bg-gray-50 py-20">
  <div className="mx-auto max-w-7xl px-5 lg:px-8">

    <div className="mb-14 text-center">
      <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        Our Capabilities
      </span>

      <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
        Powerful System Features
      </h2>

      <p className="mx-auto max-w-2xl text-gray-600">
        Explore the key features designed to make the recruitment
        application process organized, transparent, and convenient.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {/* Feature 1 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
          <FaUserCircle />
        </div>
        <h3 className="mb-3 text-xl font-bold text-gray-900">
          Applicant Profile & Document Management
        </h3>
        <p className="leading-7 text-gray-600">
          Maintain personal, academic, and professional information
          and manage the documents required for recruitment applications.
        </p>
      </div>

      {/* Feature 2 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-2xl text-green-700">
          <FaCheckCircle />
        </div>
        <h3 className="mb-3 text-xl font-bold text-gray-900">
          Smart Eligibility Checker
        </h3>
        <p className="leading-7 text-gray-600">
          Check applicant information against recruitment eligibility
          criteria to help identify whether an applicant meets the
          specified requirements.
        </p>
      </div>

      {/* Feature 3 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-2xl text-purple-700">
          <FaClipboardCheck />
        </div>
        <h3 className="mb-3 text-xl font-bold text-gray-900">
          Profile Completeness & Smart Validation
        </h3>
        <p className="leading-7 text-gray-600">
          Identify missing profile information and validate required
          applicant data before submitting an application.
        </p>
      </div>

      {/* Feature 4 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-2xl text-orange-700">
          <FaBell />
        </div>
        <h3 className="mb-3 text-xl font-bold text-gray-900">
          Application Tracking & Notifications
        </h3>
        <p className="leading-7 text-gray-600">
          Follow application progress and receive important
          recruitment-related notifications and updates.
        </p>
      </div>

      {/* Feature 5 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 lg:col-span-2">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-pink-100 text-2xl text-pink-700">
          <FaFileAlt />
        </div>
        <h3 className="mb-3 text-xl font-bold text-gray-900">
          Departmental Verification & Issue Resolution
        </h3>
        <p className="leading-7 text-gray-600">
          Support structured departmental application verification.
          When an application contains an issue, the applicant can
          correct the reported information and submit it for
          departmental re-verification.
        </p>
      </div>

    </div>
  </div>
</section>

    </div>
  )
}
