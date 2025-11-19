import React from "react";
import { NavLink } from "react-router";

const MyLink = ({ to, className = "", children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-4 py-2 rounded-lg transition-colors ${isActive
          ? "text-purple-600 font-bold text-lg underline underline-offset-8 border-purple-600"
          : `text-black hover:text-purple-600 text-base ${className}`
        }`
      }
    >
      {children}
    </NavLink>
  );
};

export default MyLink;
