import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light mt-5 pt-5 pb-3">

      <div className="container">

        <div className="row">

          {/* Logo */}
          <div className="col-md-4 mb-4">
            <h2 className="text-danger fw-bold">BookMyShow</h2>

            <p>
              Book tickets for Movies, Sports, Concerts,
              Plays, Comedy Shows and Live Events across India.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h5 className="text-warning">Quick Links</h5>

            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/events" className="text-light text-decoration-none">Events</a></li>
              <li><a href="/booking-history" className="text-light text-decoration-none">Bookings</a></li>
              <li><a href="/login" className="text-light text-decoration-none">Login</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-md-3 mb-4">
            <h5 className="text-warning">Categories</h5>

            <ul className="list-unstyled">
              <li>🎬 Movies</li>
              <li>🎤 Concerts</li>
              <li>⚽ Sports</li>
              <li>😂 Comedy Shows</li>
              <li>🎭 Drama</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h5 className="text-warning">Contact</h5>

            <p>
              <FaMapMarkerAlt className="me-2" />
              Chennai, Tamil Nadu
            </p>

            <p>
              <FaPhoneAlt className="me-2" />
              +91 9876543210
            </p>

            <p>
              <FaEnvelope className="me-2" />
              support@bookmyshowclone.com
            </p>

            <div className="mt-3">

              <a href="#" className="text-light me-3">
                <FaFacebookF size={20} />
              </a>

              <a href="#" className="text-light me-3">
                <FaInstagram size={20} />
              </a>

              <a href="#" className="text-light me-3">
                <FaTwitter size={20} />
              </a>

              <a href="#" className="text-light">
                <FaYoutube size={20} />
              </a>

            </div>

          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">
          <p className="mb-0">
            © 2026 BookMyShow Clone. All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;