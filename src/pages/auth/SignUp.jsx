
import { useState } from "react";
import {
  FaUniversity,
  FaUserGraduate,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();

    // Backend integration will be added later.
  };

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">

      {/* Left Side - Branding */}
      <section className="relative flex min-h-65 flex-col justify-between overflow-hidden bg-linear-to-br from-blue-950 via-blue-900 to-blue-700 px-6 py-8 text-white sm:px-10 lg:min-h-screen lg:px-14 lg:py-12">

        {/* Decorative Circles */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-35 border-white/5" />
        <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border-40 border-white/5" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
              <FaUniversity />
            </div>

            <div>
              <h2 className="text-lg font-bold sm:text-xl">
                University of Barishal
              </h2>
              <p className="text-xs text-blue-200">
                Online Recruitment Portal
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 my-8 max-w-lg lg:my-0">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-3xl">
            <FaUserGraduate />
          </div>

          <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Build Your Career With Us
          </h1>

          <p className="max-w-md text-sm leading-7 text-blue-100 sm:text-base">
            Join the University of Barishal recruitment portal.
            Create your applicant account and explore career
            opportunities through a simple online application process.
          </p>

          <div className="mt-7 space-y-3">
            {[
              "Easy online registration",
              "Manage your applicant profile",
              "Track your job applications",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-blue-100">
                <FaCheckCircle className="shrink-0 text-green-300" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 hidden text-xs text-blue-200 lg:block">
          © {new Date().getFullYear()} University of Barishal. All rights reserved.
        </p>
      </section>

      {/* Right Side - Signup Form */}
      <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
        <div className="w-full max-w-md">

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
              Applicant Registration
            </p>

            <h2 className="text-3xl font-bold text-slate-900">
              Create Your Account
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Enter your information below to register as an applicant.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
                autoComplete="name"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="example@email.com"
                required
                autoComplete="email"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="01XXXXXXXXX"
                required
                autoComplete="tel"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Password must contain at least 8 characters.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  required
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-700"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 h-4 w-4 accent-blue-700"
              />

              <label htmlFor="terms" className="text-sm leading-6 text-slate-600">
                I agree to the{" "}
                <a href="#" className="font-semibold text-blue-700 hover:underline">
                  Terms and Conditions
                </a>
                .
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-700 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Create Account
            </button>
          </form>

          {/* Signin Link */}
          <p className="mt-7 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/signin"
              className="font-bold text-blue-700 hover:underline"
            >
              Sign In
            </Link>
          </p>

          <p className="mt-8 text-center text-xs text-slate-400">
            University of Barishal · Online Job Application System
          </p>
        </div>
      </section>
    </div>
  );
};

export default SignUp;
