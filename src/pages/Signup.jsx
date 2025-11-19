import { useState, use } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { FcGoogle } from "react-icons/fc";
import { IoEyeOff, IoEye } from "react-icons/io5";
import { AuthContext } from "../context/AuthContext";

const Signup = () => {
  const {
    createUserWithEmailAndPasswordFunc,
    updateProfileFunc,
    signInWithEmailFunc,
    setUser,
    setLoading,
  } = use(AuthContext);

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // main signup
  const handleSignup = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photoURL = e.target.photoURL.value;
    const password = e.target.password.value;

    // password check
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasMinLength = password.length >= 6;

    if (!hasUppercase) {
      toast.error("Password must have at least one uppercase letter");
      return;
    }
    if (!hasLowercase) {
      toast.error("Password must have at least one lowercase letter");
      return;
    }
    if (!hasMinLength) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    // create user
    createUserWithEmailAndPasswordFunc(email, password)
      .then((res) => {
        // profile update
        updateProfileFunc(name, photoURL)
          .then(() => {
            setLoading(false);
            setUser({ ...res.user, displayName: name, photoURL: photoURL });
            toast.success("Account created successfully!");
            navigate("/");
          })
          .catch(() => {
            toast.error("Profile update failed");
          });
      })
      .catch((err) => {
        setLoading(false);
        if (err.code === "auth/email-already-in-use") {
          toast.error("Email already registered");
        } else {
          toast.error(err.message);
        }
      });
  };

  // google signup
  const handleGoogleSignup = () => {
    signInWithEmailFunc()
      .then((res) => {
        setLoading(false);
        setUser(res.user);
        toast.success("Google signup successful!");
        navigate("/");
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 to-teal-100 py-12 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
          <p className="text-gray-600">Join SkillSwap today</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
            <input type="text" name="name" placeholder="Full Name" required className="w-full rounded-lg border-2 border-gray-300 p-3 text-black focus:border-purple-500 focus:outline-none transition" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input type="email" name="email" placeholder="your.email@example.com" required className="w-full rounded-lg border-2 border-gray-300 p-3 text-black focus:border-purple-500 focus:outline-none transition" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Photo URL</label>
            <input type="url" name="photoURL" placeholder="https://example.com/photo.jpg" className="w-full rounded-lg border-2 border-gray-300 p-3 text-black focus:border-purple-500 focus:outline-none transition" />
          </div>
          
          {/* password field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create password"
                required
                className="w-full rounded-lg border-2 border-gray-300 p-3 text-black focus:border-purple-500 focus:outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-purple-600 transition"
              >
                {showPassword ? <IoEye size={20} /> : <IoEyeOff size={20} />}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">Min 6 chars, 1 uppercase, 1 lowercase</p>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition shadow-md hover:shadow-lgl"
          >
            Create Account
          </button>
        </form>

        <div className="divider text-gray-600">OR</div>

        {/* google signup */}
        <button
          onClick={handleGoogleSignup}
          className="flex w-full items-center justify-center gap-3 rounded-lg border-2 border-gray-300 py-3 font-semibold text-gray-700 hover:bg-gray-50 transition shadow-sm hover:shadow-md"
        >
          <FcGoogle size={24} />
          Sign up with Google
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/signin" className="text-blue-600 font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
