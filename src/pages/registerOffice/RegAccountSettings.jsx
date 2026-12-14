import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBriefcase,
  FaLock,
  FaBell,
  FaShieldAlt,
  FaSave,
  FaEye,
  FaEyeSlash,
  FaDesktop,
  FaCheckCircle,
} from "react-icons/fa";

const PasswordField = ({
  label,
  field,
  placeholder,
  password,
  setPassword,
  showPassword,
  togglePasswordVisibility,
  inputClass,
}) => (
  <div>
    <label className="mb-1.5 block text-sm font-medium text-gray-700">
      {label}
    </label>

    <div className="relative">
      <input
        required
        type={showPassword[field] ? "text" : "password"}
        value={password[field]}
        onChange={(e) =>
          setPassword((prev) => ({
            ...prev,
            [field]: e.target.value,
          }))
        }
        placeholder={placeholder}
        className={`${inputClass} pr-11`}
      />

      <button
        type="button"
        onClick={() => togglePasswordVisibility(field)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
      >
        {showPassword[field] ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  </div>
);

const RegAccountSettings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@bu.ac.bd",
    phone: "01700000000",
    designation: "Register Office Administrator",
    department: "University of Barishal",
  });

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

  const [notifications, setNotifications] = useState({
    email: true,
    inApp: true,
    circular: true,
    application: true,
    payment: true,
    security: true,
    audit: true,
  });

  const [saved, setSaved] = useState(false);

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const handleProfileSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (password.newPassword.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }

    alert(
      "Password validation successful. Backend integration is required to update it.",
    );

    setPassword({
      current: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleNotificationSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const tabs = [
    { id: "profile", label: "Profile Information", icon: <FaUser /> },
    { id: "password", label: "Change Password", icon: <FaLock /> },
    { id: "notifications", label: "Notifications", icon: <FaBell /> },
    { id: "security", label: "Security", icon: <FaShieldAlt /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Account Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account information, preferences and security.
        </p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          <FaCheckCircle />
          Changes saved in this demo interface.
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-4">
        {/* Sidebar Tabs */}
        <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <div className="mb-3 border-b px-3 py-3">
            <h2 className="font-semibold text-gray-800">Settings Menu</h2>
          </div>

          <div className="flex gap-2 overflow-x-auto lg:flex-col">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSaved(false);
                }}
                className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {tab.icon}
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className="space-y-5 lg:col-span-3">
          {/* Profile */}
          {activeTab === "profile" && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 border-b pb-4">
                <h2 className="text-lg font-bold text-gray-800">
                  Profile Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Update your personal and professional information.
                </p>
              </div>

              <form onSubmit={handleProfileSave} className="space-y-5">
                <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                    {profile.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {profile.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {profile.designation}
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      Register Office
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        required
                        value={profile.name}
                        onChange={(e) =>
                          setProfile({ ...profile, name: e.target.value })
                        }
                        className={`${inputClass} pl-9`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        required
                        value={profile.email}
                        onChange={(e) =>
                          setProfile({ ...profile, email: e.target.value })
                        }
                        className={`${inputClass} pl-9`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <div className="relative">
                      <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile({ ...profile, phone: e.target.value })
                        }
                        className={`${inputClass} pl-9`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Designation
                    </label>
                    <div className="relative">
                      <FaBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        value={profile.designation}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            designation: e.target.value,
                          })
                        }
                        className={`${inputClass} pl-9`}
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Organization
                    </label>
                    <input
                      value={profile.department}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          department: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex justify-end border-t pt-5">
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <FaSave /> Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Password */}
          {activeTab === "password" && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 border-b pb-4">
                <h2 className="text-lg font-bold text-gray-800">
                  Change Password
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Keep your account secure with a strong password.
                </p>
              </div>

              <form
                onSubmit={handlePasswordChange}
                className="max-w-xl space-y-5"
              >
                <PasswordField
                  label="Current Password"
                  field="current"
                  placeholder="Enter current password"
                  password={password}
                  setPassword={setPassword}
                  showPassword={showPassword}
                  togglePasswordVisibility={togglePasswordVisibility}
                  inputClass={inputClass}
                />

                <PasswordField
                  label="New Password"
                  field="newPassword"
                  placeholder="Enter new password"
                  password={password}
                  setPassword={setPassword}
                  showPassword={showPassword}
                  togglePasswordVisibility={togglePasswordVisibility}
                  inputClass={inputClass}
                />

                <PasswordField
                  label="Confirm New Password"
                  field="confirmPassword"
                  placeholder="Confirm new password"
                  password={password}
                  setPassword={setPassword}
                  showPassword={showPassword}
                  togglePasswordVisibility={togglePasswordVisibility}
                  inputClass={inputClass}
                />

                <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
                  <p className="font-semibold">Password requirements</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    <li>At least 8 characters.</li>
                    <li>Use uppercase and lowercase letters.</li>
                    <li>Include numbers and special characters.</li>
                    <li>Do not reuse an old password.</li>
                  </ul>
                </div>

                <div className="flex justify-end border-t pt-5">
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <FaLock /> Update Password
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 border-b pb-4">
                <h2 className="text-lg font-bold text-gray-800">
                  Notification Preferences
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Choose which notifications you want to receive.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <h3 className="mb-3 font-semibold text-gray-800">
                    Delivery Channels
                  </h3>

                  {[
                    [
                      "email",
                      "Email Notifications",
                      "Receive updates through email.",
                    ],
                    [
                      "inApp",
                      "In-app Notifications",
                      "Receive notifications inside the portal.",
                    ],
                  ].map(([key, title, description]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-4 border-b py-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {title}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {description}
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications[key]}
                        onChange={(e) =>
                          setNotifications({
                            ...notifications,
                            [key]: e.target.checked,
                          })
                        }
                        className="h-5 w-5 accent-blue-600"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="mb-3 font-semibold text-gray-800">
                    Notification Categories
                  </h3>

                  {[
                    [
                      "circular",
                      "Circular Updates",
                      "New circular publication and changes.",
                    ],
                    [
                      "application",
                      "Application Activities",
                      "Application forwarding and verification updates.",
                    ],
                    [
                      "payment",
                      "Payment Updates",
                      "Payment verification activities.",
                    ],
                    [
                      "security",
                      "Security Alerts",
                      "Important login and security events.",
                    ],
                    [
                      "audit",
                      "Audit Activities",
                      "Delegated access and Audit task updates.",
                    ],
                  ].map(([key, title, description]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-4 border-b py-4 last:border-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {title}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {description}
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications[key]}
                        onChange={(e) =>
                          setNotifications({
                            ...notifications,
                            [key]: e.target.checked,
                          })
                        }
                        className="h-5 w-5 accent-blue-600"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-end border-t pt-5">
                  <button
                    onClick={handleNotificationSave}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <FaSave /> Save Preferences
                  </button>
                </div>
              </div>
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
                    Review your account security information.
                  </p>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-green-50 p-4">
                  <FaShieldAlt className="mt-1 text-2xl text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-800">
                      Account Security
                    </h3>
                    <p className="mt-1 text-sm text-green-700">
                      Your account security settings can be managed here. Live
                      security verification will be connected through the
                      backend.
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                    <div className="flex items-center gap-3">
                      <FaDesktop className="text-xl text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-800">
                          Current Session
                        </p>
                        <p className="text-xs text-gray-500">
                          Desktop browser · Current device
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      Active
                    </span>
                  </div>

                  <div className="rounded-lg border p-4">
                    <p className="font-medium text-gray-800">Account Role</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Register Office
                    </p>
                    <p className="mt-2 text-xs text-gray-400">
                      Role changes are managed by authorized administrators.
                    </p>
                  </div>

                  <div className="rounded-lg border p-4">
                    <p className="font-medium text-gray-800">Account Status</p>
                    <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      Active
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-red-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-red-700">Sign Out</h3>
                <p className="mt-1 text-sm text-gray-500">
                  End your current account session.
                </p>
                <button
                  onClick={() => {
                    const confirmed = window.confirm(
                      "Are you sure you want to sign out?",
                    );
                    if (confirmed) {
                      window.location.href = "/signin";
                    }
                  }}
                  className="mt-4 rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegAccountSettings;
