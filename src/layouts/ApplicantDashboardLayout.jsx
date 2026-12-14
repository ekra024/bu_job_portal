
import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaUser,
  FaBriefcase,
  FaBell,
  FaSignOutAlt,
  FaGraduationCap,
  FaTools,
  FaBookOpen,
  FaAddressBook,
  FaFolderOpen,
  FaFileAlt,
  FaCreditCard,
  FaIdCard,
  FaAward,
  FaCog,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";

import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const profileItems = [
  {
    name: "My Profile",
    icon: <FaUser />,
    to: "/applicant/profile",
  },
  {
    name: "Education",
    icon: <FaGraduationCap />,
    to: "/applicant/education",
  },
  {
    name: "Experience",
    icon: <FaBriefcase />,
    to: "/applicant/experience",
  },
  {
    name: "Training",
    icon: <FaGraduationCap />,
    to: "/applicant/training",
  },
  {
    name: "Skills",
    icon: <FaTools />,
    to: "/applicant/skills",
  },
  {
    name: "Research&Publications",
    icon: <FaBookOpen />,
    to: "/applicant/research-publication",
  },
  {
    name: "References",
    icon: <FaAddressBook />,
    to: "/applicant/references",
  },
  {
    name: "Documents",
    icon: <FaFolderOpen />,
    to: "/applicant/documents",
  },
];

const menuItems = [
  {
    name: "Dashboard",
    icon: <FaHome />,
    to: "/applicant/dashboard",
  },
  {
    name: "Recruitment Circulars",
    icon: <FaBriefcase />,
    to: "/circulars",
  },
  {
    name: "My Applications",
    icon: <FaFileAlt />,
    to: "/applicant/my-applications",
  },
  {
    name: "Payments",
    icon: <FaCreditCard />,
    to: "/applicant/payment-history",
  },
  {
    name: "Admit Cards",
    icon: <FaIdCard />,
    to: "/applicant/admit-card",
  },
  {
    name: "Notifications",
    icon: <FaBell />,
    to: "/applicant/notifications",
  },
  {
    name: "Results",
    icon: <FaAward />,
    to: "/applicant/results",
  },
  {
    name: "Account Settings",
    icon: <FaCog />,
    to: "/applicant/account-settings",
  },
];

const ApplicantDashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileExpanded, setProfileExpanded] = useState(true);

  const location = useLocation();

  const isProfileActive = profileItems.some(
    (item) => location.pathname === item.to
  );

  const sidebarWidth = collapsed ? "lg:w-24" : "lg:w-64";

  const closeMobileSidebar = () => {
    setMobileOpen(false);
  };

  const toggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen((previous) => !previous);
    } else {
      setCollapsed((previous) => !previous);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
      isActive
        ? "bg-blue-700 font-semibold text-white"
        : "text-blue-100 hover:bg-white/10"
    }`;

  const profileLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
      isActive
        ? "bg-blue-700 font-semibold text-white"
        : "text-blue-100 hover:bg-white/10"
    }`;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={closeMobileSidebar}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-blue-950 text-white transition-all duration-300
          ${sidebarWidth}
          ${mobileOpen ? "w-64" : "w-24"}
        `}
      >
        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-center border-b border-white/10 px-3">
          <Link
            to="/applicant/dashboard"
            onClick={closeMobileSidebar}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-lg font-extrabold text-blue-950">
              BU
            </div>

            <div
              className={`overflow-hidden whitespace-nowrap ${
                collapsed && !mobileOpen ? "lg:hidden" : ""
              } ${!mobileOpen ? "hidden lg:block" : "block"}`}
            >
              <h2 className="text-base font-bold">
                BU Recruitment
              </h2>
              <p className="text-xs text-blue-200">
                Applicant Portal
              </p>
            </div>
          </Link>
        </div>

        {/* Applicant Information */}
        <div
          className={`border-b border-white/10 px-4 py-5 ${
            collapsed && !mobileOpen ? "lg:hidden" : ""
          } ${!mobileOpen ? "hidden lg:block" : "block"}`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 font-bold">
              A
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold">
                Applicant Name
              </h3>
              <p className="text-xs text-blue-200">
                Applicant
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-2 py-5">

          {/* Main Menu */}
          {menuItems.slice(0, 1).map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              end
              onClick={closeMobileSidebar}
              title={collapsed && !mobileOpen ? item.icon : ""}
              className={({ isActive }) =>
                `${navLinkClass({ isActive })} ${
                  collapsed && !mobileOpen ? "lg:justify-center" : ""
                }`
              }
            >
              <span className="shrink-0 text-lg">
                {item.icon}
              </span>

              <span
                className={`whitespace-nowrap ${
                  collapsed && !mobileOpen ? "lg:hidden" : ""
                } ${!mobileOpen ? "hidden lg:inline" : "inline"}`}
              >
                {!collapsed ? item.name:""}
              </span>
            </NavLink>
          ))}

          {/* Expandable Profile Section */}
          <div>
            <button
              type="button"
              onClick={() => setProfileExpanded((previous) => !previous)}
              title={collapsed && !mobileOpen ? "Profile" : ""}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm transition ${
                isProfileActive
                  ? "bg-blue-900 text-white justify-center"
                  : "text-blue-100 hover:bg-white/10"
              } ${collapsed && !mobileOpen ? "lg:justify-center" : ""}`}
            >
              <span className="flex items-center gap-3">
                <FaUser className="shrink-0 text-lg" />

                <span
                  className={`whitespace-nowrap ${
                    collapsed && !mobileOpen ? "lg:hidden" : ""
                  } ${!mobileOpen ? "hidden lg:inline" : "inline"}`}
                >
                 {!collapsed? <span>Profile</span>:""}
                </span>
              </span>

              <span
                className={`${
                  collapsed && !mobileOpen ? "lg:hidden" : ""
                } ${!mobileOpen ? "hidden lg:inline" : "inline"}`}
              >
                {profileExpanded ? (
                  <FaChevronDown className="text-xs" />
                ) : (
                  <FaChevronRight className="text-xs" />
                )}
              </span>
            </button>

            {/* Profile Submenu */}
            {profileExpanded && (
              <div className="mt-2 space-y-1 border-l border-white/20 pl-3 ml-4">
                {profileItems.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.to}
                    onClick={closeMobileSidebar}
                    title={collapsed && !mobileOpen ? item.name : ""}
                    className={({ isActive }) =>
                      `${profileLinkClass({ isActive })} ${
                        collapsed && !mobileOpen
                          ? "justify-center border-l-0 pl-5"
                          : ""
                      }`
                    }
                  >
                    <span className="shrink-0 text-base">
                      {item.icon}
                    </span>

                    <span
                      className={`whitespace-nowrap ${
                        collapsed && !mobileOpen ? "lg:hidden" : ""
                      } ${!mobileOpen ? "hidden lg:inline" : "inline"}`}
                    >
                      {!collapsed? item.name:""}
                    </span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {/* Remaining Menu */}
          {menuItems.slice(1).map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              onClick={closeMobileSidebar}
              title={collapsed && !mobileOpen ? item.name : ""}
              className={({ isActive }) =>
                `${navLinkClass({ isActive })} ${
                  collapsed && !mobileOpen ? "lg:justify-center" : ""
                }`
              }
            >
              <span className="shrink-0 text-lg">
                {item.icon}
              </span>

              <span
                className={`whitespace-nowrap ${
                  collapsed && !mobileOpen ? "lg:hidden" : ""
                } ${!mobileOpen ? "hidden lg:inline" : "inline"}`}
              >
                {!collapsed? item.name:""}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="shrink-0 border-t border-white/10 p-3">
          <Link
            to="/signin"
            onClick={closeMobileSidebar}
            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-blue-100 transition hover:bg-white/10 ${
              collapsed && !mobileOpen ? "lg:justify-center" : ""
            }`}
            title={collapsed && !mobileOpen ? "Logout" : ""}
          >
            <FaSignOutAlt className="shrink-0 text-lg" />

            <span
              className={`whitespace-nowrap ${
                collapsed && !mobileOpen ? "lg:hidden" : ""
              } ${!mobileOpen ? "hidden lg:inline" : "inline"}`}
            >
              Logout
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Area */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "ml-10 lg:ml-40" : "ml-30 lg:ml-70 "
        }`}
      >
        {/* Dashboard Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleSidebar}
              className="text-xl text-slate-700 hover:text-blue-700"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>

            <div>
              <h1 className="text-lg font-bold text-slate-800 sm:text-xl">
                Applicant Portal
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                University of Barishal
              </p>
            </div>
          </div>

          {/* Notification Link */}
          <Link
            to="/applicant/notifications"
            className="relative rounded-full bg-slate-100 p-3 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
            aria-label="Notifications"
          >
            <FaBell />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </Link>
        </header>

        {/* Child Pages */}
        <main className="">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ApplicantDashboardLayout;
