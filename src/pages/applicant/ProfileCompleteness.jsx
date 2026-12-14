
import { Link } from "react-router-dom";
import {
  FaUser,
  FaGraduationCap,
  FaBriefcase,
  FaCertificate,
  FaTools,
  FaBook,
  FaUserTie,
  FaFolderOpen,
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowRight,
  FaClipboardCheck,
} from "react-icons/fa";

// Demo checklist.
// Backend integration-এর সময় actual applicant data দিয়ে status নির্ধারিত হবে।
const checklistItems = [
  {
    id: 1,
    title: "Personal Information",
    description: "Review your personal and contact information.",
    path: "/applicant/profile",
    icon: FaUser,
    completed: true,
  },
  {
    id: 2,
    title: "Educational Qualifications",
    description: "Add your academic qualifications and certificates.",
    path: "/applicant/education",
    icon: FaGraduationCap,
    completed: true,
  },
  {
    id: 3,
    title: "Professional Experience",
    description: "Review your professional experience information.",
    path: "/applicant/experience",
    icon: FaBriefcase,
    completed: false,
  },
  {
    id: 4,
    title: "Training Information",
    description: "Add your completed training information.",
    path: "/applicant/training",
    icon: FaCertificate,
    completed: false,
  },
  {
    id: 5,
    title: "Skills",
    description: "Add your relevant skills and proficiency levels.",
    path: "/applicant/skills",
    icon: FaTools,
    completed: true,
  },
  {
    id: 6,
    title: "Research and Publications",
    description: "Manage your research and publication records.",
    path: "/applicant/research-publication",
    icon: FaBook,
    completed: false,
  },
  {
    id: 7,
    title: "References",
    description: "Provide accurate academic or professional references.",
    path: "/applicant/references",
    icon: FaUserTie,
    completed: false,
  },
  {
    id: 8,
    title: "Documents",
    description: "Review and upload your required documents.",
    path: "/applicant/documents",
    icon: FaFolderOpen,
    completed: false,
  },
];

const ProfileCompleteness = () => {
  const completedCount = checklistItems.filter(
    (item) => item.completed
  ).length;

  const totalCount = checklistItems.length;

  const percentage = Math.round(
    (completedCount / totalCount) * 100
  );

  const remainingCount = totalCount - completedCount;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Profile Completeness
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review your profile information and complete missing sections
          before applying for a recruitment circular.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <FaClipboardCheck className="text-xl text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-800">
                Profile Overview
              </h2>
            </div>

            <p className="text-sm text-gray-500">
              Review the sections below to keep your profile up to date.
            </p>

            <p className="mt-4 text-sm text-gray-600">
              <span className="font-semibold text-green-600">
                {completedCount} completed
              </span>
              {" "}out of {totalCount} sections
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div
              className="relative flex h-24 w-24 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#2563eb ${percentage}%, #e5e7eb ${percentage}% 100%)`,
              }}
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white">
                <span className="text-2xl font-bold text-gray-800">
                  {percentage}%
                </span>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800">
                {remainingCount === 0
                  ? "All sections reviewed"
                  : `${remainingCount} sections to review`}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Demo checklist status
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Validation Guidance */}
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
        <div className="flex items-start gap-3">
          <FaExclamationCircle className="mt-1 shrink-0 text-lg text-blue-600" />

          <div>
            <h3 className="font-semibold text-blue-900">
              Profile Validation Guidance
            </h3>

            <p className="mt-1 text-sm leading-6 text-blue-800">
              Review each section and provide accurate information.
              Missing information or required documents may affect your
              ability to apply for a recruitment circular.
            </p>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Profile Checklist
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Select a section to review or update your information.
          </p>
        </div>

        <div className="space-y-3">
          {checklistItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-blue-200 hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-600">
                    <Icon />
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.description}
                    </p>

                    <div className="mt-2">
                      {item.completed ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600">
                          <FaCheckCircle />
                          Reviewed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-600">
                          <FaExclamationCircle />
                          Needs Review
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <Link
                  to={item.path}
                  className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                >
                  Review Section
                  <FaArrowRight className="text-xs" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Important Note */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h3 className="font-semibold text-gray-800">
          Important Information
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Profile completeness and validation results are provided as
          guidance. They do not guarantee eligibility for a recruitment
          circular. The applicant is responsible for providing accurate
          information. Final verification will be performed by the
          respective Department Office.
        </p>
      </div>

      <p className="text-xs text-gray-400">
        Demo mode: Checklist completion status is currently based on
        sample data. Actual validation will be connected to applicant
        profile and document records during backend integration.
      </p>
    </div>
  );
};

export default ProfileCompleteness;
