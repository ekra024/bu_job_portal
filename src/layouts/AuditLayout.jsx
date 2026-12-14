
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FaClipboardCheck,
  FaTasks,
  FaCheckCircle,
  FaBell,
  FaCog,
  FaBars,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaSignOutAlt,
  FaUserShield,
  FaGraduationCap,
} from "react-icons/fa";

const auditMenuItems = [
  {
    name: "Dashboard Overview",
    path: "/audit",
    icon: FaClipboardCheck,
    end: true,
  },
  {
    name: "Assigned Tasks",
    path: "/audit/assigned-tasks",
    icon: FaTasks,
  },
  {
    name: "Completed Tasks",
    path: "/audit/completed-tasks",
    icon: FaCheckCircle,
  },
  {
    name: "Notifications",
    path: "/audit/notifications",
    icon: FaBell,
  },
  {
    name: "Account Settings",
    path: "/audit/account-settings",
    icon: FaCog,
  },
];

const AuditLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    // TODO: Backend integration হলে এখানে JWT/session clear করবে।
    navigate("/signin");
  };

  const closeMobileSidebar = () => {
    setIsMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeMobileSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          border-r border-slate-200 bg-white
          transition-all duration-300
          ${isCollapsed ? "lg:w-20" : "lg:w-72"}
          w-72
          ${
            isMobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Logo */}
        <div
          className={`flex h-20 shrink-0 items-center border-b border-slate-200 ${
            isCollapsed
              ? "justify-center px-3"
              : "justify-between px-5"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
              <FaGraduationCap size={23} />
            </div>

            {!isCollapsed && (
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-slate-800">
                  University of Barishal
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Audit Portal
                </p>
              </div>
            )}
          </div>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={closeMobileSidebar}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        </div>

        {/* Role Information */}
        {!isCollapsed && (
          <div className="mx-4 mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <FaUserShield size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800">
                  Audit Assistant
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Temporary Assigned Role
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
          {!isCollapsed && (
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Audit Workspace
            </p>
          )}

          {auditMenuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={closeMobileSidebar}
                title={isCollapsed ? item.name : ""}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-700 text-white shadow-sm"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  } ${isCollapsed ? "justify-center" : ""}`
                }
              >
                <Icon className="shrink-0 text-lg" />

                {!isCollapsed && (
                  <span className="truncate">{item.name}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="shrink-0 border-t border-slate-200 p-3">
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : ""}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <FaSignOutAlt className="shrink-0 text-lg" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          isCollapsed ? "lg:ml-20" : "lg:ml-72"
        }`}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <FaBars size={20} />
            </button>

            {/* Desktop Collapse Button */}
            <button
              type="button"
              onClick={() => setIsCollapsed((previous) => !previous)}
              className="hidden rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 lg:block"
              aria-label={
                isCollapsed ? "Expand sidebar" : "Collapse sidebar"
              }
            >
              {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
            </button>

            <div>
              <h1 className="text-base font-bold text-slate-800 sm:text-lg">
                Audit Workspace
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                University of Barishal Job Application Portal
              </p>
            </div>
          </div>

          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Audit Assistant
              </p>
              <p className="text-xs text-slate-500">Temporary Access</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              A
            </div>
          </div>
        </header>

        {/* Nested Pages */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AuditLayout;
