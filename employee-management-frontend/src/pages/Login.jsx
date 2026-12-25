import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const { token, username, role } = response.data;

      if (!token || !["ADMIN", "HR", "EMPLOYEE"].includes(role)) {
        throw new Error("Invalid login response.");
      }

      localStorage.setItem("token", token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          email: response.data.email,
          username,
          role,
        })
      );

      const destinations = {
        ADMIN: "/admin/dashboard",
        HR: "/hr/dashboard",
        EMPLOYEE: "/employee/dashboard",
      };

      navigate(destinations[role], { replace: true });

    } catch (err) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      setError(
        err.response?.data?.message ||
        err.message ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-brand-panel">
        <div className="login-brand">
          <div className="login-logo">E</div>
          <span>EMS</span>
        </div>

        <div className="login-brand-content">
          <span className="login-eyebrow">
            EMPLOYEE MANAGEMENT SYSTEM
          </span>

          <h1>Manage your workforce smarter.</h1>

          <p>
            A centralized platform to manage employees,
            departments and organizational operations.
          </p>

          <div className="login-feature">
            <span>✓</span>
            Secure role-based access
          </div>

          <div className="login-feature">
            <span>✓</span>
            Simplified employee management
          </div>

          <div className="login-feature">
            <span>✓</span>
            Real-time organizational insights
          </div>
        </div>

        <div className="login-brand-footer">
          © 2026 Employee Management System
        </div>
      </div>

      <div className="login-form-panel">
        <div className="login-form-wrapper">

          <div className="login-mobile-brand">
            <div className="login-logo">E</div>
            <span>EMS</span>
          </div>

          <div className="login-heading">
            <span>WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your credentials to continue.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="login-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>
            </div>

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <p className="login-security-note">
            Your account is protected with secure authentication.
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;