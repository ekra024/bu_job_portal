import { useState } from "react";
import {
  FaUser,
  FaLock,
  FaShieldAlt,
  FaEye,
  FaEyeSlash,
  FaSave,
  FaKey,
  FaClock,
  FaUserShield,
  FaInfoCircle,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

const initialProfile = {
  fullName: "Audit Officer",
  email: "audit.officer@bu.ac.bd",
  phone: "01712345678",
  employeeId: "BU-AUD-2026-001",
  designation: "Temporary Audit Officer",
  department: "Register Office",
};

const PasswordInput = ({
  label,
  name,
  value,
  onChange,
  visible,
  onToggle,
  placeholder,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
    </div>
  );
};

const AuditAccountSettings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState(initialProfile);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [message, setMessage] = useState("");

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

  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswords((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleProfileSubmit = (event) => {
    event.preventDefault();
    setMessage("Profile information updated successfully in demo mode.");
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setMessage("Please fill in all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    if (passwords.currentPassword === passwords.newPassword) {
      setMessage("New password must be different from the current password.");
      return;
    }

    setMessage("Password updated successfully in demo mode.");

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setShowPasswords({
      current: false,
      new: false,
      confirm: false,
    });
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Account Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account information, password and security settings.
        </p>
      </div>

      {/* Demo Notice */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
        <div className="flex items-start gap-3">
          <FaInfoCircle className="mt-0.5 shrink-0 text-blue-600" />

          <p className="text-sm leading-6 text-blue-800">
            <span className="font-bold">Demo Mode:</span> Changes are currently
            handled locally. Profile updates and password changes will be
            connected to the backend API during backend implementation.
          </p>
        </div>
      </div>

      {/* Account Overview */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-700">
            {profile.fullName
              .split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0])
              .join("")
              .toUpperCase()}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-gray-800">
              {profile.fullName}
            </h2>

            <p className="mt-1 text-sm text-gray-500">{profile.email}</p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                Audit Officer
              </span>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                Temporary Access
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex min-w-max border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setMessage("");
              }}
              className={`flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-semibold transition sm:px-6 ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Message */}
      {message && (
        <div
          className={`flex items-start gap-2 rounded-lg border p-3 text-sm ${
            message.includes("successfully")
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {message.includes("successfully") ? (
            <FaCheckCircle className="mt-0.5 shrink-0" />
          ) : (
            <FaExclamationTriangle className="mt-0.5 shrink-0" />
          )}

          <p>{message}</p>
        </div>
      )}

      {/* Profile Information */}
      {activeTab === "profile" && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Profile Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              View and update your personal contact information.
            </p>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleProfileChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  disabled
                  className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-500"
                />
                <p className="mt-1 text-xs text-gray-400">
                  Contact the Register Office for account email changes.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Employee ID
                </label>
                <input
                  type="text"
                  value={profile.employeeId}
                  disabled
                  className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Designation
                </label>
                <input
                  type="text"
                  value={profile.designation}
                  disabled
                  className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Assigned Office
                </label>
                <input
                  type="text"
                  value={profile.department}
                  disabled
                  className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-500"
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-gray-100 pt-5">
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
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800">Change Password</h2>
            <p className="mt-1 text-sm text-gray-500">
              Update your account password to keep your account secure.
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit} className="max-w-2xl space-y-5">
            <PasswordInput
              label="Current Password"
              name="currentPassword"
              value={passwords.currentPassword}
              onChange={handlePasswordChange}
              visible={showPasswords.current}
              onToggle={() => togglePasswordVisibility("current")}
              placeholder="Enter current password"
            />

            <PasswordInput
              label="New Password"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              visible={showPasswords.new}
              onToggle={() => togglePasswordVisibility("new")}
              placeholder="Enter new password"
            />

            <PasswordInput
              label="Confirm New Password"
              name="confirmPassword"
              value={passwords.confirmPassword}
              onChange={handlePasswordChange}
              visible={showPasswords.confirm}
              onToggle={() => togglePasswordVisibility("confirm")}
              placeholder="Confirm new password"
            />

            <div className="rounded-lg bg-gray-50 p-4">
              <h3 className="text-sm font-semibold text-gray-700">
                Password Requirements
              </h3>

              <ul className="mt-2 space-y-2 text-xs text-gray-600">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  At least 8 characters long.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  New password must match the confirmation.
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  New password must differ from the current password.
                </li>
              </ul>
            </div>

            <div className="flex justify-end border-t border-gray-100 pt-5">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <FaKey />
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
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <FaShieldAlt size={20} />
              </div>

              <div>
                <h2 className="font-bold text-gray-800">
                  Account Security Overview
                </h2>
                <p className="text-sm text-gray-500">
                  Security information for your Audit account.
                </p>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex items-center gap-3">
                  <FaUserShield className="text-gray-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-700">
                      Account Role
                    </p>
                    <p className="text-xs text-gray-500">
                      Assigned by Register Office
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Audit
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex items-center gap-3">
                  <FaClock className="text-gray-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-700">
                      Access Type
                    </p>
                    <p className="text-xs text-gray-500">
                      Temporary delegated access
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Restricted
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex items-center gap-3">
                  <FaLock className="text-gray-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-700">
                      Password Protection
                    </p>
                    <p className="text-xs text-gray-500">
                      Account password authentication
                    </p>
                  </div>
                </div>

                <span className="text-xs font-semibold text-green-600">
                  Enabled
                </span>
              </div>
            </div>
          </div>

          {/* Delegated Access Information */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-start gap-3">
              <FaExclamationTriangle className="mt-1 shrink-0 text-amber-600" />

              <div>
                <h3 className="font-bold text-amber-800">
                  Delegated Access Restrictions
                </h3>

                <p className="mt-2 text-sm leading-6 text-amber-700">
                  Your Audit account has limited permissions assigned by the
                  Register Office. You cannot independently change your role,
                  assigned audit tasks, authorized records, access scope or
                  access expiry date.
                </p>

                <p className="mt-2 text-sm leading-6 text-amber-700">
                  Your access may be modified, suspended or revoked by the
                  Register Office according to the assigned responsibilities.
                </p>
              </div>
            </div>
          </div>

          {/* Security Recommendations */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-800">
              Security Recommendations
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <FaCheckCircle className="mt-0.5 shrink-0 text-green-500" />
                Never share your account password with other users.
              </li>

              <li className="flex items-start gap-2">
                <FaCheckCircle className="mt-0.5 shrink-0 text-green-500" />
                Use a strong and unique password.
              </li>

              <li className="flex items-start gap-2">
                <FaCheckCircle className="mt-0.5 shrink-0 text-green-500" />
                Access only the records authorized for your assigned tasks.
              </li>

              <li className="flex items-start gap-2">
                <FaCheckCircle className="mt-0.5 shrink-0 text-green-500" />
                Report suspicious account activity to the Register Office.
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditAccountSettings;
