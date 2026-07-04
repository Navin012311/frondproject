import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Login Successful!");

    // Navigate to home page after login
    navigate("/");
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg">
            <div className="card-header bg-danger text-white text-center">
              <h2>BookMyShow Login</h2>
            </div>

            <div className="card-body">
              <form onSubmit={handleLogin}>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">
                    <FaEnvelope className="me-2" />
                    Email
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">
                    <FaLock className="me-2" />
                    Password
                  </label>

                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <input
                      type="checkbox"
                      className="form-check-input me-2"
                      id="remember"
                    />
                    <label htmlFor="remember">Remember Me</label>
                  </div>

                  <Link
                    to="/register"
                    className="text-danger text-decoration-none"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <button type="submit" className="btn btn-danger w-100">
                  Login
                </button>
              </form>
            </div>

            <div className="card-footer text-center">
              Don't have an account?
              <Link
                to="/register"
                className="text-danger text-decoration-none ms-2"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;