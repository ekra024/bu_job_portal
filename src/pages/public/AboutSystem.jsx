import { FaCheckCircle } from "react-icons/fa";


export default function AboutSystem() {
  return (
    <div>
      
{/* About the System Section */}
<section id="about" className="bg-white py-20">
  <div className="mx-auto max-w-7xl px-5 lg:px-8">

    <div className="grid items-center gap-12 lg:grid-cols-2">

      {/* Left Content */}
      <div>
        <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
          About Our Platform
        </span>

        <h2 className="mb-6 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
          A Smarter Way to Manage University Recruitment
        </h2>

        <p className="mb-5 leading-8 text-gray-600">
          The Online Job Application and Recruitment Management
          System is designed to simplify and organize the recruitment
          application process at the University of Barishal.
        </p>

        <p className="mb-5 leading-8 text-gray-600">
          The platform provides a centralized environment where
          applicants can explore recruitment circulars, submit
          applications, manage their academic and professional
          information, and track application progress.
        </p>

        <p className="leading-8 text-gray-600">
          It also supports organized departmental verification,
          application issue resolution, and recruitment-related
          communication to improve transparency and coordination
          throughout the recruitment process.
        </p>
      </div>

      {/* Right Content */}
      <div className="rounded-3xl bg-blue-50 p-8 md:p-10">

        <h3 className="mb-7 text-2xl font-bold text-gray-900">
          Our Key Objectives
        </h3>

        <div className="space-y-6">

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
              <FaCheckCircle />
            </div>
            <div>
              <h4 className="mb-1 font-bold text-gray-900">
                Centralized Application Submission
              </h4>
              <p className="text-sm leading-6 text-gray-600">
                Provide a single platform for submitting and
                managing recruitment applications.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
              <FaCheckCircle />
            </div>
            <div>
              <h4 className="mb-1 font-bold text-gray-900">
                Organized Verification
              </h4>
              <p className="text-sm leading-6 text-gray-600">
                Support structured verification by the Register
                Office and relevant Department Offices.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
              <FaCheckCircle />
            </div>
            <div>
              <h4 className="mb-1 font-bold text-gray-900">
                Transparent Recruitment Progress
              </h4>
              <p className="text-sm leading-6 text-gray-600">
                Help applicants follow their application status
                and receive important recruitment updates.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

    </div>
  )
}
