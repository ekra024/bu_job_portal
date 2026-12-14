import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaArrowRight,
  FaBriefcase,
  FaCalendarAlt,
  FaFileAlt,
  
} from "react-icons/fa";
import HowSystemWorks from "./HowSystemWorks";
import FeatureSection from "./FeatureSection";
import AboutSystem from "./AboutSystem";
import GeneralNotice from "./GeneralNotice";

const sampleCirculars = [
  {
    id: 1,
    slug: "lecturer-cse",
    title: "Lecturer",
    department: "Department of CSE",
    type: "Teaching Position",
    deadline: "Sample deadline",
    status: "Open",
  },
  {
    id: 2,
    slug: "administrative-officer",
    title: "Administrative Officer",
    department: "Administrative Section",
    type: "Administrative Position",
    deadline: "Sample deadline",
    status: "Open",
  },
  {
    id: 3,
    slug: "office-assistant",
    title: "Office Assistant",
    department: "Registrar Office",
    type: "Staff Position",
    deadline: "Sample deadline",
    status: "Open",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-linear-to-br from-blue-950 via-blue-800 to-blue-700 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="mb-6 inline-block rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
              University of Barishal
            </span>

            <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Build Your Career
              <span className="block text-blue-300">With Us</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 md:text-lg">
              Explore career opportunities at the University of Barishal. Apply
              for teaching and administrative positions through our online job
              application portal.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/circulars"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-800 transition hover:bg-blue-50"
              >
                Explore Jobs <FaArrowRight />
              </Link>

              <Link
                to="/signup"
                className="rounded-lg border border-white/50 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Create Account
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <h3 className="text-2xl font-bold">Online</h3>
                <p className="mt-1 text-sm text-blue-200">
                  Application Process
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">Secure</h3>
                <p className="mt-1 text-sm text-blue-200">
                  Applicant Information
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">Easy</h3>
                <p className="mt-1 text-sm text-blue-200">
                  Application Tracking
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex md:justify-end">
            <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-800">
                <FaGraduationCap size={38} />
              </div>

              <h2 className="mt-8 text-2xl font-bold">
                Your Next Opportunity Starts Here
              </h2>

              <p className="mt-3 leading-7 text-blue-100">
                Discover opportunities, submit applications and follow your
                recruitment journey in one place.
              </p>

              <div className="mt-8 rounded-xl bg-white p-5 text-gray-800">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
                    <FaFileAlt size={22} />
                  </div>
                  <div>
                    <p className="font-semibold">Online Job Application</p>
                    <p className="text-sm text-gray-500">
                      Simple and organized process
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recruitment Circulars */}
      <section id="circulars" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold text-blue-700">OPPORTUNITIES</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Latest Recruitment Circulars
            </h2>
            <p className="mt-3 text-gray-500">
              Explore available positions and application information.
            </p>
          </div>

          <Link
            to="/circulars"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
          >
            View All Circulars
            <FaArrowRight />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sampleCirculars.map((circular) => (
            <div
              key={circular.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                  <FaBriefcase size={22} />
                </div>

                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                  {circular.status}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {circular.title}
              </h3>

              <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                {circular.department}
              </p>

              <div className="mt-5 border-t border-gray-100 pt-5">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Category:</span>{" "}
                  {circular.type}
                </p>

                <p className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                  <FaCalendarAlt className="text-blue-600" />
                  {circular.deadline}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to={`/circulars/${circular.slug}`}
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white transition hover:bg-blue-800"
                >
                  View Details <FaArrowRight size={13} />
                </Link>

                <Link
                  to="/signin"
                  className="flex items-center justify-center gap-2 rounded-lg border border-blue-700 px-4 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  Sign In to Apply <FaArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-xs text-gray-400">
          Note: These are demonstration entries, not official recruitment
          announcements.
        </p>
      </section>

      <HowSystemWorks />
      <FeatureSection />
      <AboutSystem />
      <GeneralNotice />

      {/* Call to Action */}
      <section className="bg-blue-800 px-5 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to Start Your Journey?</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
          Create your applicant account and explore career opportunities at the
          University of Barishal.
        </p>

        <Link
          to="/signup"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-800 transition hover:bg-blue-50"
        >
          Get Started <FaArrowRight />
        </Link>
      </section>
    </div>
  );
};

export default Home;
