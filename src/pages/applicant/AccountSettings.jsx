
import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaShieldAlt,
  FaSave,
  FaEye,
  FaEyeSlash,
  FaInfoCircle,
} from "react-icons/fa";

const AccountSettings = () => {
  const [account, setAccount] = useState({
    username: "applicant123",
    email: "applicant@example.com",
  });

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

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleAccountChange = (e) => {
    setAccount({
      ...account,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswords({
      ...passwords,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const togglePassword = (field) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const handleAccountSubmit = (e) => {
    e.preventDefault();

    setSuccess(
      "Demo: Account information update request submitted."
    );
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setError("Please fill in all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (passwords.currentPassword === passwords.newPassword) {
      setError(
        "New password must be different from your current password."
      );
      return;
    }

    setSuccess(
      "Demo: Password change request submitted successfully."
    );

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const renderPasswordField = (label, name, visibilityKey) => (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="relative">
        <input
          type={showPasswords[visibilityKey] ? "text" : "password"}
          name={name}
          value={passwords[name]}
          onChange={handlePasswordChange}
          placeholder={`Enter ${label.toLowerCase()}`}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="button"
          onClick={() => togglePassword(visibilityKey)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
          aria-label={`Toggle ${label}`}
        >
          {showPasswords[visibilityKey] ? (
            <FaEyeSlash />
          ) : (
            <FaEye />
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div >
        <h1 className="text-2xl font-bold text-gray-800">
          Account Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account information and security settings.
        </p>
      </div>

      {/* Account Information */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-gray-100 p-5">
          <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
            <FaUser />
          </div>

          <div>
            <h2 className="font-bold text-gray-800">
              Account Information
            </h2>
            <p className="text-sm text-gray-500">
              View and manage your account details.
            </p>
          </div>
        </div>

        <form onSubmit={handleAccountSubmit} className="space-y-5 p-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={account.username}
              onChange={handleAccountChange}
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="email"
                value={account.email}
                readOnly
                className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-500 outline-none"
              />
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Email is currently read-only in this interface.
            </p>
          </div>

          {success && (
            <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </div>
          )}

          <div className="flex justify-end border-t border-gray-100 pt-4">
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

      {/* Change Password */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-gray-100 p-5">
          <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
            <FaLock />
          </div>

          <div>
            <h2 className="font-bold text-gray-800">
              Change Password
            </h2>
            <p className="text-sm text-gray-500">
              Update your password to keep your account secure.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-5 p-5">
          {renderPasswordField(
            "Current Password",
            "currentPassword",
            "current"
          )}

          {renderPasswordField(
            "New Password",
            "newPassword",
            "new"
          )}

          {renderPasswordField(
            "Confirm New Password",
            "confirmPassword",
            "confirm"
          )}

          <div className="rounded-lg bg-blue-50 p-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-blue-800">
              <FaInfoCircle />
              Password Requirements
            </p>

            <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-blue-700">
              <li>At least 8 characters long.</li>
              <li>New password must match the confirmation.</li>
              <li>New password should differ from current password.</li>
            </ul>
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </div>
          )}

          <div className="flex justify-end border-t border-gray-100 pt-4">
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

      {/* Security Information */}
      <div className="flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
        <FaShieldAlt className="mt-1 shrink-0 text-green-600" />

        <div>
          <h3 className="font-semibold text-green-800">
            Account Security
          </h3>

          <p className="mt-1 text-sm text-green-700">
            Your account credentials and password changes must be
            securely verified and processed by the backend.
          </p>
        </div>
      </div>

      {/* Demo Notice */}
      <p className="text-xs text-gray-400">
        Note: This is a frontend demonstration. Account information
        and password changes are not saved until backend integration.
      </p>
    </div>
  );
};

export default AccountSettings;
