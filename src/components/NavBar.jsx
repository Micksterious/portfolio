import React from "react";
import "../style/NavBar.css";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="NavBar">
      <NavLink to="/" className="Nav-logo">
        Michelangelo Javier
      </NavLink>
      <ul className="Nav-links">
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              "Nav-link" + (isActive ? " active" : "")
            }
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              "Nav-link" + (isActive ? " active" : "")
            }
          >
            Projects
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/resume"
            className={({ isActive }) =>
              "Nav-link" + (isActive ? " active" : "")
            }
          >
            Resume
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              "Nav-link" + (isActive ? " active" : "")
            }
          >
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
