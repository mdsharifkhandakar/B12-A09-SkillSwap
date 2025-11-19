import { Link, NavLink } from "react-router";
import logo from "../assets/Cgfsb09192021_Vector_Image_on_VectorStock-removebg-preview.png";
import MyLink from "./MyLink";
import MyContainer from "./MyContainer";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { ClockLoader } from "react-spinners";

const Navbar = () => {
  const { user, signoutUserFunc, setUser, loading } = useContext(AuthContext);

  const handleSignout = () => {
    signoutUserFunc()
      .then(() => {
        toast.success("Signout successful");
        setUser(null);
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  return (
    <div className="bg-white bg-white/80 backdrop-blur shadow-sm sticky top-0 z-50">
      <MyContainer>
        <div className="navbar">
          <div className="navbar-start">
            {/* Mobile Dropdown */}
            <div className="dropdown">
              <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
              </div>
              <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                <li><NavLink to="/">Home</NavLink></li>
                {user && <li><NavLink to="/skill-details">Skill Details</NavLink></li>}
                <li><NavLink to="/profile">My Profile</NavLink></li>
                {!user && <li><NavLink to="/signup">Get Started</NavLink></li>}
              </ul>
            </div>

            {/* Logo */}
            <Link to="/" className="  text-xl normal-case flex items-center font-extrabold">
              <img src={logo} className="w-[50px]" alt="Logo" />
              <span className="text-purple-600">Skill<span className="text-[#ea8a25]">S</span>wap</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="navbar-center hidden lg:flex">
            <ul className="flex items-center gap-2">
              <li>
                <MyLink to="/">Home</MyLink>
              </li>
              {user && (
                <li>
                  <MyLink to="/skill-details">Skill Details</MyLink>
                </li>
              )}
              <li>
                <MyLink to="/profile">My Profile</MyLink>
              </li>
            </ul>
          </div>

          {/* Right Side */}
          <div className="navbar-end gap-3">
            {loading ? (
              <ClockLoader color="#ec4899" size={25} /> // pink tone to match buttons
            ) : user ? (
              <div className="dropdown dropdown-end dropdown-hover">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                  <div className="w-10 rounded-full border-2 border-[#8b5cf6]">
                    <img
                      src={user?.photoURL || "https://via.placeholder.com/88"}
                      alt="Profile"
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-1 w-52 p-2 shadow z-[1]"
                >
                  <li className="menu-title text-purple-600 font-semibold">
                    {user?.displayName}
                  </li>
                  <li>
                    <Link to="/profile" className="hover:text-purple-600">
                      My Profile
                    </Link>
                  </li>
                  <li>
                    <button onClick={handleSignout} className="hover:text-pink-600">
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
                  <>
                    <Link
                      to="/signin"
                      className="btn text-[16px] bg-gradient-to-r from-[#8b5cf6] to-[#9810fa] hover:from-[#7c3aed] hover:to-[#db2777] hidden sm:inline-flex text-white border-0"
                    >
                      Sign in
                    </Link>

                    <Link
                      to="/signup"
                      className="btn text-[16px] bg-gradient-to-r from-[#605dff] to-[#8b5cf6] hover:from-[#7c3aed] hover:to-[#db2777] text-white border-0"
                    >
                      Get Started
                    </Link>
                  </>

            )}
          </div>

        </div>
      </MyContainer>
    </div>
  );
};

export default Navbar;