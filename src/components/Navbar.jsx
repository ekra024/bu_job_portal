
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaGraduationCap,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaChevronDown,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Temporary state for UI testing.
  // Replace with real authentication context later.
  const [isAuthenticated] = useState(true);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? "text-blue-700" : "text-gray-600 hover:text-blue-700"
    }`;

  const closeMenu = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
            <FaGraduationCap size={25} />
          </div>

          <div>
            <h1 className="text-lg font-bold text-gray-900">
              University of Barishal
            </h1>
            <p className="text-xs text-gray-500">
              Job Application Portal
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/circulars" className={navLinkClass}>
            Recruitment Circulars
          </NavLink>

          <a
            href="/#about"
            className="text-sm font-medium text-gray-600 transition hover:text-blue-700"
          >
            About the System
          </a>
        </div>

        {/* Authentication / Profile Menu */}
        <div className="hidden items-center gap-3 md:flex">
          {!isAuthenticated ? (
            <>
              <Link
                to="/signin"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-gray-100"
              >
                <FaUserCircle className="text-2xl text-blue-700" />

                <span className="text-sm font-semibold text-gray-800">
                  Applicant
                </span>

                <FaChevronDown className="text-xs text-gray-500" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-gray-200 bg-white py-2 shadow-lg">
                  <Link
                    to="/applicant/dashboard"
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50"
                  >
                    <FaUser />
                    Dashboard
                  </Link>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      // Real logout will be implemented with authentication.
                    }}
                    className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-xl text-gray-700 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            <NavLink to="/" onClick={closeMenu} className={navLinkClass}>
              Home
            </NavLink>

            <NavLink
              to="/circulars"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Recruitment Circulars
            </NavLink>

            <a
              href="/#about"
              onClick={closeMenu}
              className="text-sm font-medium text-gray-600"
            >
              About the System
            </a>

            <div className="border-t border-gray-100 pt-4">
              {!isAuthenticated ? (
                <div className="flex gap-3">
                  <Link
                    to="/signin"
                    onClick={closeMenu}
                    className="flex-1 rounded-lg border border-blue-700 py-2 text-center text-sm font-semibold text-blue-700"
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="flex-1 rounded-lg bg-blue-700 py-2 text-center text-sm font-semibold text-white"
                  >
                    Register
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <FaUserCircle className="text-2xl text-blue-700" />
                    <span className="text-sm font-semibold text-gray-800">
                      Applicant
                    </span>
                  </div>

                  <Link
                    to="/applicant/dashboard"
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-blue-50"
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={closeMenu}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
