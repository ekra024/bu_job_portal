
import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCamera,
  FaPen,
  FaSave,
  
} from "react-icons/fa";


const ApplicantProfile = () => {
  const [profile, setProfile] = useState({
    fullName: "",
    dateOfBirth: "",
    gender: "",
    nationality: "Bangladeshi",
    nidNumber: "",
    email: "",
    phone: "",
    alternatePhone: "",
    presentAddress: "",
    permanentAddress: "",
  });

  const [photo, setPhoto] = useState(null);
  const [signature, setSignature] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleFileChange = (e, setter) => {
    const file = e.target.files[0];

    if (file) {
      setter(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary frontend demonstration.
    // Backend integration will save the profile information.
    alert("Profile information updated successfully (Demo).");
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const labelClass = "text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            

            <h1 className="text-2xl font-bold text-slate-800">
              Applicant Profile
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              View and manage your personal and contact information.
            </p>
          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
            <FaUser />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Personal Information */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-800">
                Personal Information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Provide your personal and identification details.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className={labelClass}>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={profile.dateOfBirth}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Gender</label>
                <select
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Nationality</label>
                <input
                  type="text"
                  name="nationality"
                  value={profile.nationality}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>NID / Passport Number</label>
                <input
                  type="text"
                  name="nidNumber"
                  value={profile.nidNumber}
                  onChange={handleChange}
                  placeholder="Enter NID or Passport number"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-800">
                Contact Information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Provide your current contact details and addresses.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  <FaEnvelope className="mr-2 inline text-blue-700" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <FaPhone className="mr-2 inline text-blue-700" />
                  Mobile Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Alternate Phone Number</label>
                <input
                  type="tel"
                  name="alternatePhone"
                  value={profile.alternatePhone}
                  onChange={handleChange}
                  placeholder="Enter alternate number"
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>
                  <FaMapMarkerAlt className="mr-2 inline text-blue-700" />
                  Present Address
                </label>
                <textarea
                  name="presentAddress"
                  value={profile.presentAddress}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter your present address"
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>
                  <FaMapMarkerAlt className="mr-2 inline text-blue-700" />
                  Permanent Address
                </label>
                <textarea
                  name="permanentAddress"
                  value={profile.permanentAddress}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter your permanent address"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Profile Photograph */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Profile Photograph
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Upload your profile photograph.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-slate-100 text-3xl text-slate-400">
                {photo ? (
                  <img
                    src={photo}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <FaCamera />
                )}
              </div>

              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100">
                  <FaCamera /> Upload Photograph
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, setPhoto)}
                    className="hidden"
                  />
                </label>
                <p className="mt-2 text-xs text-slate-500">
                  Image preview only. File upload will be connected later.
                </p>
              </div>
            </div>
          </section>

          {/* Signature */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Signature
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Upload your signature image.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-24 w-48 items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 text-3xl text-slate-400">
                {signature ? (
                  <img
                    src={signature}
                    alt="Signature preview"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <FaPen />
                )}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100">
                <FaPen /> Upload Signature
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, setSignature)}
                  className="hidden"
                />
              </label>
            </div>
          </section>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              <FaSave /> Save Profile
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ApplicantProfile;
