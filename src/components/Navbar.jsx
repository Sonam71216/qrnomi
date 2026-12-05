import React from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/images/qr-nomi.png";

function Navbar() {
  return (
    <header className="header py-2">
      <div className="container">
      <nav className="navbar navbar-expand-md qr-navbar px-0">
        {/* Logo click karne par Landing Page (/) par jayega */}
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold" to="/">
          <img src={Logo} alt="QR Nomi Logo" className="nav-logo" />
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#qrNavigation"
          aria-controls="qrNavigation" 
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="qrNavigation">
          <div className="navbar-nav ms-auto align-items-md-center gap-md-3">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "active fw-semibold text-danger" : ""}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/scan"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active fw-semibold text-danger" : ""}`
              }
            >
              Scan QR
            </NavLink>

            <NavLink
              to="/create"
              className={({ isActive }) =>
                `btn qr-nav-button ms-md-2 mt-2 mt-md-0 ${
                  isActive ? "btn-danger text-white" : "btn-outline-danger"
                }`
              }
            >
              Create QR
            </NavLink>
          </div>
        </div>
      </nav>
      </div>
    </header>
  );
}

export default Navbar;