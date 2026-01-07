import React from "react";
import { NavLink, Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">

        {/* LOGO */}
        <NavLink className="navbar-brand" to="/">
          Bus Reservation
        </NavLink>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV ITEMS */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          {/* CENTER LINKS */}
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">About Us</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/buses">Buses</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact Us</NavLink>
            </li>
          </ul>

          {/* LOGIN DROPDOWN */}
          <ul className="navbar-nav me-4">
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle btn btn-success"
                to="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Login
              </Link>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <NavLink className="dropdown-item" to="/login">
                    User
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/admin-login">
                    Admin
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  );
};

export default Header;
