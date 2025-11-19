import { useState } from "react";
import { Link, useLocation } from "react-router";
import { toast } from "react-toastify";
import { use } from "react";
import { AuthContext } from "../context/AuthContext";
import { MdErrorOutline } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoOpenOutline } from "react-icons/io5";


const ForgotPassword = () => {
  const location = useLocation();
  const { sendPassResetEmailFunc } = use(AuthContext);
  const [email, setEmail] = useState(location.state?.email || "");

  // password reset handler
  const handleResetPassword = (e) => {
    e.preventDefault();
    const resetEmail = e.target.email.value;

    if (!resetEmail) {
      toast.error("Please enter your email address");
      return;
    }

    // reset link
    sendPassResetEmailFunc(resetEmail)
      .then(() => {
        toast.success("Password reset email sent successfully! Please check your inbox.");
      })
      .catch((error) => {
        // common error check
        if (error.code === "auth/user-not-found") {
          toast.error("No account found with this email");
        } else if (error.code === "auth/invalid-email") {
          toast.error("Invalid email address");
        } else {
          toast.error(error.message);
        }
      });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 py-12 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl"><RiLockPasswordFill /></span>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Forgot Password?
          </h2>
          <p className="text-gray-600">
            No worries! Enter your email and we'll send you reset instructions
          </p>
        </div>

        {/* main form */}
        <form onSubmit={handleResetPassword} className="space-y-6">
          {/* email input */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
              className="w-full rounded-lg border-2 border-gray-300 p-3 focus:border-orange-500 focus:outline-none transition"
            />
          </div>

          {/* submit button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition shadow-md hover:shadow-lg"
          >
            Send Reset Link
          </button>
        </form>

        {/* back to login */}
        <div className="mt-6 text-center">
          <Link
            to="/signin"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700 hover:underline transition inline-flex items-center gap-2"
          >
            <IoMdArrowRoundBack />
            Back to Sign In
          </Link>
        </div>

        {/*message box */}
        <div className="mt-8 bg-orange-50 border border-orange-200 rounded-lg p-4">
          <p className="text-sm text-gray-700 flex items-start gap-2">
            <span className="text-2xl"><MdErrorOutline /></span>
            <span>
              Check your email inbox for the password reset link. Click the link in the email to create a new password.
            </span>
          </p>
        </div>

        {/* gmail open link */}
        <div className="mt-4 text-center">
          <a
            href="https://mail.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center gap-1"
          >
            Open Gmail
            <IoOpenOutline />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
