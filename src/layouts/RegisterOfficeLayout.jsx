
import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

import {
  FaUniversity,
  FaBars,
  FaTimes,
  FaHome,
  FaBuilding,
  FaBriefcase,
  FaFileAlt,
  FaShareSquare,
  FaMoneyBillWave,
  FaClipboardCheck,
  FaUserCheck,
  FaCalendarAlt,
  FaAward,
  FaBell,
  FaChartBar,
  FaUsers,
  FaUserShield,
  FaHistory,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";

const RegisterOfficeLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [recruitmentExpanded, setRecruitmentExpanded] = useState(true);
  const [administrationExpanded, setAdministrationExpanded] = useState(true);

  const location = useLocation();

  const recruitmentItems = [
    {
      name: "Recruitment Circulars",
      path: "/register-office/circulars",
      icon: <FaBriefcase />,
    },
    {
      name: "Applications",
      path: "/register-office/applications",
      icon: <FaFileAlt />,
    },
    {
      name: "Forward Applications",
      path: "/register-office/forward-applications",
      icon: <FaShareSquare />,
    },
    {
      name: "Payment Verification",
      path: "/register-office/payment-verification",
      icon: <FaMoneyBillWave />,
    },
    {
      name: "Department Verification",
      path: "/register-office/department-verification",
      icon: <FaClipboardCheck />,
    },
    {
      name: "Shortlisting",
      path: "/register-office/shortlisting",
      icon: <FaUserCheck />,
    },
    {
      name: "Examination & Interview",
      path: "/register-office/selection-events",
      icon: <FaCalendarAlt />,
    },
    {
      name: "Results Management",
      path: "/register-office/results",
      icon: <FaAward />,
    },
  ];

  const administrationItems = [
    {
      name: "Notifications",
      path: "/register-office/notifications",
      icon: <FaBell />,
    },
    {
      name: "Reports",
      path: "/register-office/reports",
      icon: <FaChartBar />,
    },
    {
      name: "User & Role Management",
      path: "/register-office/users",
      icon: <FaUsers />,
    },
    {
      name: "Delegated Access",
      path: "/register-office/delegated-access",
      icon: <FaUserShield />,
    },
    {
      name: "Audit Trail",
      path: "/register-office/audit-trail",
      icon: <FaHistory />,
    },
    {
      name: "Account Settings",
      path: "/register-office/account-settings",
      icon: <FaCog />,
    },
  ];

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-blue-700 text-white shadow-sm"
        : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
    }`;

  const closeMobileSidebar = () => setMobileOpen(false);

  const renderNavItems = (items) =>
    items.map((item) => (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={closeMobileSidebar}
        title={collapsed ? item.name : ""}
        className={navLinkClass}
      >
        <span className="shrink-0 text-base">{item.icon}</span>

        {!collapsed && (
          <span className="min-w-0 flex-1">{item.name}</span>
        )}
      </NavLink>
    ));

  const isRecruitmentActive = recruitmentItems.some(
    (item) => location.pathname === item.path
  );

  const isAdministrationActive = administrationItems.some(
    (item) => location.pathname === item.path
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeMobileSidebar}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white transition-all duration-300
          ${collapsed ? "md:w-20" : "md:w-72"}
          w-72
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0`}
      >

        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-center border-b border-slate-100 px-4">
          <Link
            to="/register-office"
            onClick={closeMobileSidebar}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-800 text-white">
              <FaUniversity className="text-xl" />
            </div>
            {!collapsed? <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-800">
                Register Office
              </h2>
              <p className="text-xs text-slate-500">
                University of Barishal
              </p>
            </div>: ""}
            
          </Link>

          {/* Mobile Close */}
          <button
            type="button"
            onClick={closeMobileSidebar}
            className="ml-auto rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-5">

          {/* Dashboard */}
          <NavLink
            to="/register-office"
            end
            onClick={closeMobileSidebar}
            className={navLinkClass}
          >
            <FaHome className="shrink-0 text-base" />
            <span className="flex-1">Dashboard Overview</span>
          </NavLink>

          {/* Department Management */}
          <NavLink
            to="/register-office/departments"
            onClick={closeMobileSidebar}
            className={navLinkClass}
          >
            <FaBuilding className="shrink-0 text-base" />
            <span className="flex-1">Department Management</span>
          </NavLink>

          {/* Recruitment Management Group */}
          <div className="pt-3">
            {!collapsed && (
              <button
                type="button"
                onClick={() =>
                  setRecruitmentExpanded(!recruitmentExpanded)
                }
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider ${
                  isRecruitmentActive
                    ? "text-blue-700"
                    : "text-slate-400"
                }`}
              >
                Recruitment Management

                {recruitmentExpanded ? (
                  <FaChevronDown />
                ) : (
                  <FaChevronRight />
                )}
              </button>
            )}

            {(recruitmentExpanded || collapsed) && (
              <div className="mt-2 space-y-1">
                {renderNavItems(recruitmentItems)}
              </div>
            )}
          </div>

          {/* Administration Group */}
          <div className="pt-3">
            {!collapsed && (
              <button
                type="button"
                onClick={() =>
                  setAdministrationExpanded(!administrationExpanded)
                }
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider ${
                  isAdministrationActive
                    ? "text-blue-700"
                    : "text-slate-400"
                }`}
              >
                Administration

                {administrationExpanded ? (
                  <FaChevronDown />
                ) : (
                  <FaChevronRight />
                )}
              </button>
            )}

            {(administrationExpanded || collapsed) && (
              <div className="mt-2 space-y-1">
                {renderNavItems(administrationItems)}
              </div>
            )}
          </div>
        </nav>

        {/* Logout */}
        <div className="shrink-0 border-t border-slate-100 p-3">
          <Link
            to="/signin"
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <FaSignOutAlt className="shrink-0 text-base" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Area */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "md:ml-20" : "md:ml-72"
        }`}
      >

        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6">

          <div className="flex items-center gap-3">

            {/* Desktop Sidebar Toggle */}
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className="hidden rounded-lg p-2.5 text-slate-600 transition hover:bg-slate-100 md:inline-flex"
              aria-label="Toggle sidebar"
            >
              <FaBars />
            </button>

            {/* Mobile Sidebar Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2.5 text-slate-600 transition hover:bg-slate-100 md:hidden"
              aria-label="Open sidebar"
            >
              <FaBars />
            </button>

            <div>
              <h1 className="text-sm font-bold text-slate-800 sm:text-base">
                Register Office Panel
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                Recruitment Management System
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/register-office/notifications"
              className="relative rounded-lg p-2.5 text-slate-600 transition hover:bg-slate-100"
              aria-label="Notifications"
            >
              <FaBell className="text-lg" />
            </Link>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">
              RO
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default RegisterOfficeLayout;
