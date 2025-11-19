import { Link } from "react-router";
import MyContainer from "./MyContainer";
import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6 mt-16">
      <MyContainer>
        {/* main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 px-4 md:px-0 text-left lg:place-items-start">

          {/* section title */}
          <div className="w-full lg:ml-25">
            <h3 className="text-xl font-bold mb-4 text-purple-400">SkillSwap</h3>
            <p className="text-gray-400 mb-4">
              Connect with local experts and master any skill. Your journey to
              learning starts here and keeps growing with every connection.
            </p>
          </div>

          {/* quick links */}
          <div className="w-full lg:ml-26">
            <h3 className="text-xl font-bold mb-4 text-purple-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-purple-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/skill-Details" className="text-gray-400 hover:text-purple-400 transition">
                  Skill Details
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-gray-400 hover:text-purple-400 transition">
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* contact info */}
          <div className="w-full">
            <h3 className="text-xl font-bold mb-4 text-purple-400">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-purple-400 mt-1" />
                <span className="text-gray-400">123 Education City, Dhaka</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-purple-400" />
                <a
                  href="mailto:support@skillswap.com"
                  className="text-gray-400 hover:text-purple-400 transition"
                >
                  support@skillswap.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-purple-400" />
                <a
                  href="tel:+1234567890"
                  className="text-gray-400 hover:text-purple-400 transition"
                >
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </div>

          {/* social links */}
          <div className="w-full">
            <h3 className="text-xl font-bold mb-4 text-purple-400">Follow Me</h3>
            <div className="flex gap-5">
              <a
                href="https://www.facebook.com/share/1CDdKY3VoC/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a578ff] text-3xl hover:scale-125 transition-transform duration-200"
              >
                <FaFacebook />
              </a>
              <a
                href="https://github.com/mdsharifkhandakar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a578ff] text-3xl hover:scale-125 transition-transform duration-200"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/mdsharifkhandakar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a578ff] text-3xl hover:scale-125 transition-transform duration-200"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://x.com/MdSharifkhanda"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a578ff] text-3xl hover:scale-125 transition-transform duration-200"
              >
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>

        {/* line */}
        <div className="border-t border-gray-800 my-6 mx-4 md:mx-0"></div>

        {/* bottom small footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-4 md:px-0">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} SkillSwap. All rights reserved.
          </p>

          <div className="flex gap-6 flex-wrap justify-center">
            <Link
              to="/privacy-policy"
              className="text-gray-400 hover:text-purple-400 transition text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="text-gray-400 hover:text-purple-400 transition text-sm"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookie-policy"
              className="text-gray-400 hover:text-purple-400 transition text-sm"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </MyContainer>
    </footer>
  );
};

export default Footer;
