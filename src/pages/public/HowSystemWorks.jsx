import {
  FaUserPlus,
  FaSearch,
  FaCheckCircle,
  FaFileAlt,
  FaCalendarAlt,
} from "react-icons/fa";

export default function HowSystemWorks() {
  return (
    <div>
      
{/* How the System Works Section */}
<section id="how-it-works" className="bg-white py-20">
  <div className="mx-auto max-w-7xl px-5 lg:px-8">

    <div className="mb-14 text-center">
      <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        Simple Process
      </span>

      <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
        How the System Works
      </h2>

      <p className="mx-auto max-w-2xl text-gray-600">
        Follow these simple steps to apply for recruitment opportunities
        at the University of Barishal.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">

      {/* Step 1 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-700">
          <FaUserPlus />
        </div>
        <span className="mb-2 block text-sm font-bold text-blue-700">
          STEP 01
        </span>
        <h3 className="mb-3 text-lg font-bold text-gray-900">
          Create Account
        </h3>
        <p className="text-sm leading-6 text-gray-600">
          Create an account and complete your applicant profile with
          the necessary personal and professional information.
        </p>
      </div>

      {/* Step 2 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-2xl text-green-700">
          <FaSearch />
        </div>
        <span className="mb-2 block text-sm font-bold text-green-700">
          STEP 02
        </span>
        <h3 className="mb-3 text-lg font-bold text-gray-900">
          Explore Circulars
        </h3>
        <p className="text-sm leading-6 text-gray-600">
          Explore available recruitment circulars and carefully
          review their eligibility criteria.
        </p>
      </div>

      {/* Step 3 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-2xl text-purple-700">
          <FaCheckCircle />
        </div>
        <span className="mb-2 block text-sm font-bold text-purple-700">
          STEP 03
        </span>
        <h3 className="mb-3 text-lg font-bold text-gray-900">
          Check Eligibility
        </h3>
        <p className="text-sm leading-6 text-gray-600">
          Check your eligibility and ensure that your profile contains
          all the required information.
        </p>
      </div>

      {/* Step 4 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-2xl text-orange-700">
          <FaFileAlt />
        </div>
        <span className="mb-2 block text-sm font-bold text-orange-700">
          STEP 04
        </span>
        <h3 className="mb-3 text-lg font-bold text-gray-900">
          Submit Application
        </h3>
        <p className="text-sm leading-6 text-gray-600">
          Submit your application with the required documents and
          complete the applicable fee payment, if required.
        </p>
      </div>

      {/* Step 5 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-100 text-2xl text-pink-700">
          <FaCalendarAlt />
        </div>
        <span className="mb-2 block text-sm font-bold text-pink-700">
          STEP 05
        </span>
        <h3 className="mb-3 text-lg font-bold text-gray-900">
          Track Application
        </h3>
        <p className="text-sm leading-6 text-gray-600">
          Track your application progress and receive important
          recruitment-related updates and notifications.
        </p>
      </div>

    </div>
  </div>
</section>

    </div>
  )
}
