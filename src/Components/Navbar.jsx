import React from "react";
import { Link } from "react-router-dom";
import { FaUserCircle, FaSearch, FaMapMarkerAlt } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          BookMyShow
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarMenu">

          {/* Search Box */}
          <form className="d-flex mx-auto w-50">
            <div className="input-group">
              <span className="input-group-text">
                <FaSearch />
              </span>

              <input
                type="text"
                className="form-control"
                placeholder="Search Movies, Events, Sports..."
              />
            </div>
          </form>

          {/* Right Side */}
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item me-3">
              <span className="text-white">
                <FaMapMarkerAlt /> Chennai
              </span>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/events">
                Events
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/booking-history">
                My Bookings
              </Link>
            </li>

            <li className="nav-item">
              <Link className="btn btn-light btn-sm mx-2" to="/login">
                Login
              </Link>
            </li>

            <li className="nav-item">
              <Link className="btn btn-warning btn-sm" to="/register">
                Register
              </Link>
            </li>

            <li className="nav-item ms-3">
              <FaUserCircle size={30} color="white" />
            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;