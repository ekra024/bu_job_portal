
import { useState } from "react";
import {
  FaUser,
  FaLock,
  FaShieldAlt,
  FaSave,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaIdBadge,
} from "react-icons/fa";

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const initialProfile = {
  name: "Dr. Hasan Mahmud",
  email: "hasan.cse@bu.ac.bd",
  phone: "01712345678",
  designation: "Department Verification Officer",
  department: "Department of CSE",
  employeeId: "BU-CSE-DO-001",
};

const PasswordField = ({
  label,
 
  value,
  onChange,
  visible,
  onToggle,
  placeholder,
}) => (
  <div>
    <label className="mb-1.5 block text-sm font-medium text-gray-700">
      {label}
    </label>

    <div className="relative">
      <input
        required
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${inputClass} pr-12`}
        autoComplete="new-password"
      />

      <button
        type="button"
        onClick={onToggle}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
      >
        {visible ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  </div>
);

const DepartmentAccountSettings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState(initialProfile);

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    newPassword: false,
    confirmPassword: false,
  });

  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  

  const tabs = [
    {
      id: "profile",
      label: "Profile Information",
      icon: <FaUser />,
    },
    {
      id: "password",
      label: "Change Password",
      icon: <FaLock />,
    },
    {
      id: "security",
      label: "Security",
      icon: <FaShieldAlt />,
    },
  ];

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFeedback({ type: "", message: "" });
  };

  const handleProfileSave = (e) => {
    e.preventDefault();

    if (!profile.name.trim() || !profile.phone.trim()) {
      showFeedback("error", "Please complete all required fields.");
      return;
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(profile.phone)) {
      showFeedback("error", "Please enter a valid phone number.");
      return;
    }

    // Demo only: Backend API integration is required.
    showFeedback(
      "success",
      "Profile information saved in this demo interface."
    );
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (password.newPassword.length < 8) {
      showFeedback(
        "error",
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      showFeedback(
        "error",
        "New password and confirmation do not match."
      );
      return;
    }

    if (password.current === password.newPassword) {
      showFeedback(
        "error",
        "New password must be different from the current password."
      );
      return;
    }

    // Demo only: Actual password verification and update
    // must be performed securely through the backend.
    setPassword({
      current: "",
      newPassword: "",
      confirmPassword: "",
    });

    setShowPassword({
      current: false,
      newPassword: false,
      confirmPassword: false,
    });

    showFeedback(
      "success",
      "Password validation successful. Backend integration is required to update it."
    );
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setFeedback({ type: "", message: "" });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Account Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account information and security preferences.
        </p>
      </div>

      {/* Feedback */}
      {feedback.message && (
        <div
          className={`flex items-start gap-2 rounded-lg border p-3 text-sm ${
            feedback.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.type === "success" && (
            <FaCheckCircle className="mt-0.5 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-4">
        {/* Settings Navigation */}
        <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <div className="mb-3 border-b px-3 py-3">
            <h2 className="font-semibold text-gray-800">
              Settings Menu
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto lg:flex-col">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {tab.icon}
                <span className="whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className="min-w-0 space-y-5 lg:col-span-3">
          {/* Profile Information */}
          {activeTab === "profile" && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 border-b pb-4">
                <h2 className="text-lg font-bold text-gray-800">
                  Profile Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your permitted personal and contact information.
                </p>
              </div>

              {/* Profile Summary */}
              <div className="mb-6 flex flex-col gap-4 rounded-xl bg-gray-50 p-4 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                  {profile.name.charAt(0)}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {profile.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {profile.designation}
                  </p>
                  <span className="mt-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                    Department Office
                  </span>
                </div>
              </div>

              <form onSubmit={handleProfileSave} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <input
                      required
                      name="name"
                      value={profile.name}
                      onChange={handleProfileChange}
                      className={inputClass}
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        value={profile.email}
                        readOnly
                        className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10`}
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-400">
                      Email changes require authorized account verification.
                    </p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <div className="relative">
                      <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        required
                        name="phone"
                        value={profile.phone}
                        onChange={handleProfileChange}
                        className={`${inputClass} pl-10`}
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Employee ID
                    </label>
                    <div className="relative">
                      <FaIdBadge className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        value={profile.employeeId}
                        readOnly
                        className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Designation
                    </label>
                    <input
                      value={profile.designation}
                      readOnly
                      className={`${inputClass} cursor-not-allowed bg-gray-50`}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Assigned Department
                    </label>
                    <div className="relative">
                      <FaBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        value={profile.department}
                        readOnly
                        className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10`}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end border-t pt-5">
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <FaSave />
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Change Password */}
          {activeTab === "password" && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 border-b pb-4">
                <h2 className="text-lg font-bold text-gray-800">
                  Change Password
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Update your account password securely.
                </p>
              </div>

              <form
                onSubmit={handlePasswordChange}
                className="space-y-5"
              >
                <PasswordField
                  label="Current Password"
                  field="current"
                  value={password.current}
                  onChange={(e) => {
                    setPassword((previous) => ({
                      ...previous,
                      current: e.target.value,
                    }));
                  }}
                  visible={showPassword.current}
                  onToggle={() =>
                    togglePasswordVisibility("current")
                  }
                  placeholder="Enter current password"
                />

                <PasswordField
                  label="New Password"
                  field="newPassword"
                  value={password.newPassword}
                  onChange={(e) => {
                    setPassword((previous) => ({
                      ...previous,
                      newPassword: e.target.value,
                    }));
                  }}
                  visible={showPassword.newPassword}
                  onToggle={() =>
                    togglePasswordVisibility("newPassword")
                  }
                  placeholder="Enter new password"
                />

                <PasswordField
                  label="Confirm New Password"
                  field="confirmPassword"
                  value={password.confirmPassword}
                  onChange={(e) => {
                    setPassword((previous) => ({
                      ...previous,
                      confirmPassword: e.target.value,
                    }));
                  }}
                  visible={showPassword.confirmPassword}
                  onToggle={() =>
                    togglePasswordVisibility("confirmPassword")
                  }
                  placeholder="Confirm new password"
                />

                <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
                  <h3 className="text-sm font-semibold text-blue-800">
                    Password Requirements
                  </h3>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-blue-700">
                    <li>Minimum 8 characters.</li>
                    <li>New password and confirmation must match.</li>
                    <li>New password must differ from current password.</li>
                  </ul>
                </div>

                <div className="flex justify-end border-t pt-5">
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <FaLock />
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <div className="space-y-5">
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 border-b pb-4">
                  <h2 className="text-lg font-bold text-gray-800">
                    Security Overview
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Review your account access and security information.
                  </p>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-green-50 p-4">
                  <FaShieldAlt className="mt-1 shrink-0 text-2xl text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-800">
                      Account Security
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-green-700">
                      Your account is assigned to the Department Office.
                      Access permissions are managed by the system
                      according to your assigned role and department.
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    {
                      label: "Account Role",
                      value: "Department Office",
                    },
                    {
                      label: "Assigned Department",
                      value: profile.department,
                    },
                    {
                      label: "Employee ID",
                      value: profile.employeeId,
                    },
                    {
                      label: "Registered Email",
                      value: profile.email,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col gap-1 border-b border-gray-100 pb-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="text-sm text-gray-500">
                        {item.label}
                      </span>
                      <span className="break-all text-sm font-medium text-gray-800">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-semibold text-gray-800">
                  Access Control
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Your account can access only the applications and
                  departmental records authorized for your assigned
                  department. These permissions cannot be changed from
                  Account Settings.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        <strong>Demo Notice:</strong> Account information currently uses
        local sample data. Profile updates and password changes require
        backend API integration. Password verification, hashing and
        authorization must be handled securely on the server.
      </div>
    </div>
  );
};

export default DepartmentAccountSettings;
