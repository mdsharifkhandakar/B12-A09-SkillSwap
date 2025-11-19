import { useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { IoEyeOff, IoEye } from "react-icons/io5";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { use } from "react";
import { AuthContext } from "../context/AuthContext";

const Signin = () => {
  const [show, setShow] = useState(false);
  const emailRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state || "/";

  const {
    signInWithEmailAndPasswordFunc,
    signInWithEmailFunc,
    setLoading,
    setUser,
    user,
  } = use(AuthContext);


  if (user) {
    navigate("/");
    return null;
  }

  //email-password login
  const handleSignin = (e) => {
    e.preventDefault();
    const email = e.target.email?.value;
    const password = e.target.password?.value;

    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    signInWithEmailAndPasswordFunc(email, password)
      .then((res) => {
        setLoading(false);
        setUser(res.user);
        toast.success("Login successful!");
        navigate(from);
      })
      .catch((e) => {
        if (e.code === "auth/invalid-credential") {
          toast.error("Invalid email or password");
        } else {
          toast.error(e.message);
        }
      });
  };

  // google login
  const handleGoogleSignin = () => {
    signInWithEmailFunc()
      .then((res) => {
        setLoading(false);
        setUser(res.user);
        toast.success("Google login successful!");
        navigate(from);
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 py-12 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* title section */}
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Sign In</h2>
          <p className="text-gray-600">Welcome back to SkillSwap</p>
        </div>

        {/* main form */}
        <form onSubmit={handleSignin} className="space-y-4">
          {/* email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">Email</label>
            <input
              ref={emailRef}
              type="email"
              name="email"
              placeholder="your.email@example.com"
              required
              className="w-full rounded-lg border-2 border-gray-300 p-3 text-black focus:border-purple-500 focus:outline-none transition"
            />
          </div>

          {/* password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                required
                className="w-full rounded-lg border-2 border-gray-300 p-3 text-black  focus:border-purple-500 focus:outline-none transition"
              />
              
              {/* eye toggle button */}
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-purple-600 transition"
              >
                {show ? <IoEye size={20} /> : <IoEyeOff size={20} />}
              </button>
            </div>
          </div>

          {/* forgot password */}
          <div className="text-right">
            <Link
              to="/forgot-password"
              state={{ email: emailRef.current?.value }}
              className="text-sm font-semibold text-purple-600 hover:text-purple-700 hover:underline transition"
            >
              Forgot Password?
            </Link>
          </div>

          {/* login button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition shadow-md hover:shadow-lgl"
          >
            Sign In
          </button>
        </form>

        <div className="divider text-gray-600">OR</div>

        {/* google login button */}
        <button
          onClick={handleGoogleSignin}
          className="flex w-full items-center justify-center gap-3 rounded-lg border-2 border-gray-300 py-3 font-semibold text-gray-700 hover:bg-gray-50 transition shadow-sm hover:shadow-md"
        >
          <FcGoogle size={24} />
          Sign in with Google
        </button>

        {/* signup link */}
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup" className="text-purple-600 font-semibold hover:underline">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;
