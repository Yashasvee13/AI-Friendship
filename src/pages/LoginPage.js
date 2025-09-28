import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const from = location.state?.from?.pathname || "/app/dashboard";

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.username.trim()) errs.username = "Username required";
    if (!formData.password.trim()) errs.password = "Password required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const res = await login(formData.username, formData.password);
    if (res.success) navigate(from);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-pink-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">
          Login
        </h2>
        <button
          className="mb-6 text-orange-600 font-semibold hover:underline"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>
        <form className="space-y-6" onSubmit={handleSubmit} autoComplete="off">
          <div>
            <label className="text-sm font-medium text-gray-800 mb-1 block">
              Username
            </label>
            <input
              type="text"
              name="username"
              autoComplete="username"
              value={formData.username}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.username ? "border-red-400" : "border-gray-200"
              } focus:outline-none focus:ring-2 focus:ring-orange-300`}
            />
            {errors.username && (
              <p className="text-xs text-red-500 mt-2">{errors.username}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-800 mb-1 block">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.password ? "border-red-400" : "border-gray-200"
                } focus:outline-none focus:ring-2 focus:ring-orange-300`}
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400"
                onClick={() => setShowPassword((p) => !p)}
                tabIndex={-1}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 mt-2">{errors.password}</p>
            )}
          </div>
          <button
            type="submit"
            className="btn-primary w-full py-3 text-lg mt-2"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <div className="text-center mt-8">
          <Link
            to="/register"
            className="text-orange-600 font-semibold hover:underline"
          >
            Create a new account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
