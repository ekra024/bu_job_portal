
import { Link } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3 text-white">
            <FaGraduationCap size={30} />
            <h2 className="text-lg font-bold">
              University of Barishal
            </h2>
          </div>

          <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
            Online Job Application and Recruitment Management
            System for the University of Barishal.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-white">Home</Link>
            <a href="/#circulars" className="hover:text-white">
              Job Circulars
            </a>
            <Link to="/signin" className="hover:text-white">Sign In</Link>
            <Link to="/signup" className="hover:text-white">Sign Up</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-white">Contact Information</h3>
          <p className="mt-5 text-sm leading-7 text-gray-400">
            University of Barishal
            <br />
            Kornokathi, Barishal, Bangladesh
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 px-5 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} University of Barishal.
        All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
