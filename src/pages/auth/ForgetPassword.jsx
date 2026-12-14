
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaEnvelope } from "react-icons/fa";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <div className="mb-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl text-blue-700">
            <FaEnvelope />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Forgot Password?
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Enter your registered email address. We will provide
            instructions to reset your password.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-lg border border-green-200 bg-green-50 p-5 text-center">
            <h2 className="font-semibold text-green-800">
              Request Submitted
            </h2>

            <p className="mt-2 text-sm leading-6 text-green-700">
              If an account exists for this email, password reset
              instructions will be sent.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Send Reset Instructions
            </button>
          </form>
        )}

        <Link
          to="/signin"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          <FaArrowLeft />
          Back to Login
        </Link>
      </div>
    </section>
  );
};

export default ForgotPassword;
