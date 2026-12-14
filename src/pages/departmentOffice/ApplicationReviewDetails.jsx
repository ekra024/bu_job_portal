import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaUser,
  FaGraduationCap,
  FaBriefcase,
  FaBookOpen,
  FaAward,
  FaUsers,
  FaFileAlt,
  FaDownload,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaClock,
  FaCreditCard,
  FaLock,
} from "react-icons/fa";
import VerificationDecision from "./VerificationDecision";

const sampleApplications = [
  {
    id: "APP-2026-001",
    name: "Rahim Ahmed",
    email: "rahim.ahmed@example.com",
    phone: "+880 1712-345678",
    address: "Barishal, Bangladesh",
    dateOfBirth: "15 March 1998",
    gender: "Male",
    department: "Department of CSE",
    position: "Lecturer",
    circular: "Lecturer Recruitment Circular 2026",
    submissionDate: "02 December 2026",
    applicationStatus: "Pending Review",
    paymentStatus: "Paid",

    education: [
      {
        degree: "B.Sc. in Computer Science and Engineering",
        institution: "University of Barishal",
        subject: "Computer Science and Engineering",
        result: "CGPA 3.75 / 4.00",
        passingYear: "2022",
      },
      {
        degree: "HSC",
        institution: "Barishal Government College",
        subject: "Science",
        result: "GPA 5.00 / 5.00",
        passingYear: "2018",
      },
    ],

    experience: [
      {
        designation: "Junior Software Engineer",
        organization: "ABC Software Ltd.",
        duration: "January 2023 - November 2025",
        description: "Worked on web application development.",
      },
    ],

    research: [
      {
        title: "Machine Learning Approaches for Data Classification",
        publication: "International Research Journal",
        year: "2025",
      },
    ],

    training: [
      {
        title: "Advanced Web Development",
        organization: "ICT Training Center",
        duration: "3 Months",
      },
    ],

    skills: ["JavaScript", "React.js", "Node.js", "MongoDB", "Python"],

    references: [
      {
        name: "Dr. Example Person",
        designation: "Professor",
        institution: "University of Barishal",
        email: "example@bu.ac.bd",
        phone: "+880 1812-345678",
      },
    ],

    documents: [
      {
        name: "Academic Certificate.pdf",
        type: "Educational Certificate",
        size: "1.2 MB",
        date: "02 December 2026",
      },
      {
        name: "Academic Transcript.pdf",
        type: "Academic Transcript",
        size: "850 KB",
        date: "02 December 2026",
      },
      {
        name: "National ID.pdf",
        type: "Identity Document",
        size: "500 KB",
        date: "02 December 2026",
      },
      {
        name: "CV_Rahim_Ahmed.pdf",
        type: "Curriculum Vitae",
        size: "950 KB",
        date: "02 December 2026",
      },
    ],
  },
];

const SectionCard = ({ title, icon: Icon, children }) => (
  <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
    <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
      <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
        <Icon />
      </div>
      <h2 className="font-semibold text-gray-800">{title}</h2>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const InfoItem = ({ label, value }) => (
  <div>
    <p className="text-xs font-medium text-gray-400">{label}</p>
    <p className="mt-1 wrap-break-words text-sm font-medium text-gray-800">
      {value || "Not provided"}
    </p>
  </div>
);

const EmptyMessage = ({ children }) => (
  <p className="rounded-lg bg-gray-50 px-4 py-5 text-center text-sm text-gray-500">
    {children}
  </p>
);

const ApplicationReviewDetails = () => {
  const { id } = useParams();

  const application = sampleApplications.find((app) => app.id === id);

  if (!application) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
        <FaFileAlt className="mx-auto mb-4 text-4xl text-gray-300" />
        <h2 className="text-lg font-semibold text-gray-800">
          Application Not Found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          The requested application could not be found in the demo records.
        </p>
        <Link
          to="/department-office/forwarded-applications"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <FaArrowLeft />
          Back to Applications
        </Link>
      </div>
    );
  }

  const statusStyle =
    application.applicationStatus === "Approved"
      ? "bg-green-100 text-green-700"
      : application.applicationStatus === "Issue Reported"
        ? "bg-red-100 text-red-700"
        : "bg-amber-100 text-amber-700";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          to="/department-office/forwarded-applications"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          <FaArrowLeft />
          Back to Forwarded Applications
        </Link>

        <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Application Review
            </p>
            <h1 className="mt-2 text-xl font-bold text-gray-800 sm:text-2xl">
              {application.name}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Application ID: {application.id}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${statusStyle}`}
          >
            {application.applicationStatus}
          </span>
        </div>
      </div>

      {/* Application Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">Position</p>
          <p className="mt-2 font-semibold text-gray-800">
            {application.position}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">Department</p>
          <p className="mt-2 font-semibold text-gray-800">
            {application.department}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">Submission Date</p>
          <p className="mt-2 font-semibold text-gray-800">
            {application.submissionDate}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">Payment Status</p>
          <p className="mt-2 flex items-center gap-2 font-semibold text-green-700">
            <FaCheckCircle />
            {application.paymentStatus}
          </p>
        </div>
      </div>

      {/* Personal Information */}
      <SectionCard title="Personal & Contact Information" icon={FaUser}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem label="Full Name" value={application.name} />
          <InfoItem label="Date of Birth" value={application.dateOfBirth} />
          <InfoItem label="Gender" value={application.gender} />

          <div>
            <p className="text-xs font-medium text-gray-400">Email Address</p>
            <p className="mt-1 flex items-center gap-2 break-all text-sm font-medium text-gray-800">
              <FaEnvelope className="shrink-0 text-blue-500" />
              {application.email}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-400">Phone Number</p>
            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-gray-800">
              <FaPhone className="shrink-0 text-blue-500" />
              {application.phone}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-400">Address</p>
            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-gray-800">
              <FaMapMarkerAlt className="shrink-0 text-blue-500" />
              {application.address}
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Education */}
      <SectionCard title="Educational Qualifications" icon={FaGraduationCap}>
        {application.education.length > 0 ? (
          <div className="space-y-4">
            {application.education.map((item, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-100 p-4"
              >
                <h3 className="font-semibold text-gray-800">{item.degree}</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <InfoItem label="Institution" value={item.institution} />
                  <InfoItem label="Subject" value={item.subject} />
                  <InfoItem label="Result" value={item.result} />
                  <InfoItem label="Passing Year" value={item.passingYear} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyMessage>No educational information provided.</EmptyMessage>
        )}
      </SectionCard>

      {/* Experience */}
      <SectionCard title="Professional Experience" icon={FaBriefcase}>
        {application.experience.length > 0 ? (
          <div className="space-y-4">
            {application.experience.map((item, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-100 p-4"
              >
                <h3 className="font-semibold text-gray-800">
                  {item.designation}
                </h3>
                <p className="mt-1 text-sm text-blue-600">
                  {item.organization}
                </p>
                <p className="mt-2 text-xs text-gray-500">{item.duration}</p>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyMessage>No professional experience provided.</EmptyMessage>
        )}
      </SectionCard>

      {/* Research */}
      <SectionCard title="Research & Publications" icon={FaBookOpen}>
        {application.research.length > 0 ? (
          <div className="space-y-3">
            {application.research.map((item, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-100 p-4"
              >
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{item.publication}</p>
                <p className="mt-1 text-xs text-gray-400">
                  Publication Year: {item.year}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyMessage>No research or publications provided.</EmptyMessage>
        )}
      </SectionCard>

      {/* Training and Skills */}
      <SectionCard title="Training & Skills" icon={FaAward}>
        <div className="space-y-5">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">
              Training
            </h3>

            {application.training.length > 0 ? (
              <div className="space-y-3">
                {application.training.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-gray-100 p-4"
                  >
                    <p className="font-medium text-gray-800">{item.title}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {item.organization}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Duration: {item.duration}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyMessage>No training information provided.</EmptyMessage>
            )}
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-700">Skills</h3>

            {application.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {application.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <EmptyMessage>No skills provided.</EmptyMessage>
            )}
          </div>
        </div>
      </SectionCard>

      {/* References */}
      <SectionCard title="References" icon={FaUsers}>
        {application.references.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {application.references.map((item, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-100 p-4"
              >
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="mt-1 text-sm text-gray-600">{item.designation}</p>
                <p className="mt-1 text-sm text-gray-500">{item.institution}</p>
                <p className="mt-3 break-all text-xs text-blue-600">
                  {item.email}
                </p>
                <p className="mt-1 text-xs text-gray-500">{item.phone}</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyMessage>No references provided.</EmptyMessage>
        )}
      </SectionCard>

      {/* Documents */}
      <SectionCard title="Uploaded Documents" icon={FaFileAlt}>
        <div className="space-y-3">
          {application.documents.map((document, index) => (
            <div
              key={index}
              className="flex flex-col gap-3 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-lg bg-red-50 p-3 text-red-600">
                  <FaFileAlt />
                </div>

                <div className="min-w-0">
                  <p className="break-all text-sm font-semibold text-gray-800">
                    {document.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {document.type} · {document.size}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Uploaded: {document.date}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled
                title="Document preview will be connected with backend storage later"
                className="inline-flex w-fit cursor-not-allowed items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-400"
              >
                <FaDownload />
                Preview
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Circular and Eligibility */}
      <SectionCard title="Recruitment Circular & Eligibility" icon={FaFileAlt}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InfoItem label="Circular" value={application.circular} />
          <InfoItem label="Position" value={application.position} />
          <InfoItem label="Department" value={application.department} />
          <InfoItem
            label="Application Submission"
            value={application.submissionDate}
          />
        </div>

        <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm font-semibold text-blue-800">
            Eligibility Requirements
          </p>
          <p className="mt-2 text-sm leading-6 text-blue-700">
            The relevant circular contains the official educational,
            professional, and other eligibility requirements. The Department
            Officer should verify the submitted information against that
            circular.
          </p>
        </div>
      </SectionCard>

      {/* Status */}
      <SectionCard title="Application & Payment Status" icon={FaCreditCard}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">
            <FaClock className="text-xl text-amber-600" />
            <div>
              <p className="text-xs text-gray-500">Application Status</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {application.applicationStatus}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">
            <FaCheckCircle className="text-xl text-green-600" />
            <div>
              <p className="text-xs text-gray-500">Payment Status</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {application.paymentStatus}
              </p>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Read-only notice */}
      <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
        <FaLock className="mt-0.5 shrink-0 text-amber-700" />
        <div>
          <p className="text-sm font-semibold text-amber-800">
            Read-only Application Information
          </p>
          <p className="mt-1 text-xs leading-5 text-amber-700">
            Department Office users can inspect the submitted information and
            supporting documents. They cannot directly modify the applicant's
            original information.
          </p>
        </div>
      </div>

      <VerificationDecision
        applicationId={application.id}
        applicantName={application.applicantName}
      />

      {/* Back Button */}
      <div className="flex justify-end">
        <Link
          to="/department-office/forwarded-applications"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
        >
          <FaArrowLeft />
          Back to Applications
        </Link>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-xs leading-5 text-amber-800">
          <strong>Demo Data:</strong> Applicant details and document metadata
          are sample records. Actual application information and secure document
          previews will be loaded from the backend.
        </p>
      </div>
    </div>
  );
};

export default ApplicationReviewDetails;
