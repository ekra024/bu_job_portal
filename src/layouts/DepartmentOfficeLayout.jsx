
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FaGraduationCap,
  FaBars,
  FaTimes,
  FaTachometerAlt,
  FaInbox,
  FaClipboardCheck,
  FaExclamationCircle,
  FaRedo,
  FaCheckCircle,
  FaBell,
  FaHistory,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";


const SidebarContent = ({
  collapsed,
  mobileOpen,
  navigation,
  linkClass,
  onNavigate,
  onLogout,
}) => (
  <div className="flex h-full flex-col bg-white">
    {/* Logo */}
    <div
      className={`flex h-20 items-center border-b border-gray-200 ${
        collapsed && !mobileOpen
          ? "justify-center px-2"
          : "gap-3 px-5"
      }`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-2xl text-white">
        <FaGraduationCap />
      </div>

      {(!collapsed || mobileOpen) && (
        <div>
          <h2 className="text-sm font-bold text-gray-800">
            University of Barishal
          </h2>
          <p className="text-xs text-gray-500">
            Department Office
          </p>
        </div>
      )}
    </div>

    {/* Assigned Department */}
    {(!collapsed || mobileOpen) && (
      <div className="mx-4 mt-5 rounded-lg bg-blue-50 p-3">
        <p className="text-xs text-gray-500">
          Assigned Department
        </p>
        <p className="mt-1 text-sm font-semibold text-blue-800">
          Department of CSE
        </p>
      </div>
    )}

    {/* Navigation */}
    <nav className="mt-5 flex-1 space-y-1 overflow-y-auto px-3 pb-4">
      {navigation.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.end}
          title={collapsed && !mobileOpen ? item.name : ""}
          onClick={onNavigate}
          className={linkClass}
        >
          <span className="shrink-0 text-lg">
            {item.icon}
          </span>

          {(!collapsed || mobileOpen) && (
            <span className="whitespace-nowrap">
              {item.name}
            </span>
          )}
        </NavLink>
      ))}
    </nav>

    {/* Logout */}
    <div className="border-t border-gray-200 p-3">
      <button
        onClick={onLogout}
        title={collapsed && !mobileOpen ? "Sign Out" : ""}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        <FaSignOutAlt className="shrink-0 text-lg" />

        {(!collapsed || mobileOpen) && (
          <span>Sign Out</span>
        )}
      </button>
    </div>
  </div>
);


const DepartmentOfficeLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();

  const navigation = [
    {
      name: "Dashboard Overview",
      path: "/department-office",
      icon: <FaTachometerAlt />,
      end: true,
    },
    {
      name: "Forwarded Applications",
      path: "/department-office/forwarded-applications",
      icon: <FaInbox />,
    },
    {
      name: "Pending Reviews",
      path: "/department-office/pending-reviews",
      icon: <FaClipboardCheck />,
    },
    {
      name: "Reported Issues",
      path: "/department-office/reported-issues",
      icon: <FaExclamationCircle />,
    },
    {
      name: "Resubmitted Applications",
      path: "/department-office/resubmitted-applications",
      icon: <FaRedo />,
    },
    {
      name: "Verified / Reviewed",
      path: "/department-office/verified-applications",
      icon: <FaCheckCircle />,
    },
    {
      name: "Notifications",
      path: "/department-office/notifications",
      icon: <FaBell />,
    },
    {
      name: "Audit History",
      path: "/department-office/audit-history",
      icon: <FaHistory />,
    },
    {
      name: "Account Settings",
      path: "/department-office/account-settings",
      icon: <FaCog />,
    },
  ];

  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to sign out?"
    );

    if (confirmed) {
      navigate("/signin");
    }
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"
    }`;

 

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden border-r border-gray-200 bg-white transition-all duration-300 md:block ${
          collapsed ? "w-20" : "w-72"
        }`}
      >
        <SidebarContent
  collapsed={collapsed}
  mobileOpen={false}
  navigation={navigation}
  linkClass={linkClass}
  onNavigate={() => {}}
  onLogout={handleLogout}
/>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-gray-200 bg-white transition-transform duration-300 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end border-b p-3">
            <button
              onClick={() => setMobileOpen(false)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            >
              <FaTimes />
            </button>
          </div>

          <div className="min-h-0 flex-1">
            <SidebarContent
  collapsed={false}
  mobileOpen={true}
  navigation={navigation}
  linkClass={linkClass}
  onNavigate={() => setMobileOpen(false)}
  onLogout={handleLogout}
/>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "md:ml-20" : "md:ml-72"
        }`}
      >
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6">
          <div className="flex items-center gap-3">
            {/* Desktop Collapse Button */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:block"
              title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
            >
              <FaBars />
            </button>

            <div>
              <h1 className="text-sm font-bold text-gray-800 sm:text-base">
                Department Office Portal
              </h1>
              <p className="hidden text-xs text-gray-500 sm:block">
                Application Review and Verification
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/department-office/notifications"
              className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100"
              title="Notifications"
            >
              <FaBell className="text-lg" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
            </Link>

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-gray-800">
                Department Officer
              </p>
              <p className="text-xs text-gray-500">
                Department of CSE
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              DO
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DepartmentOfficeLayout;
