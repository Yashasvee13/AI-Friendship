import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    full_name: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.username.trim()) errs.username = "Username required";
    if (!formData.email.trim()) errs.email = "Email required";
    if (!formData.password.trim()) errs.password = "Password required";
    if (formData.password !== formData.confirmPassword)
      errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const { username, email, full_name, password } = formData;
    const res = await register({ username, email, full_name, password });
    if (res.success) navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-soft-yellow to-coral flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">
          Create Account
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
              Email
            </label>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.email ? "border-red-400" : "border-gray-200"
              } focus:outline-none focus:ring-2 focus:ring-orange-300`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-2">{errors.email}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-800 mb-1 block">
              Full Name
            </label>
            <input
              type="text"
              name="full_name"
              autoComplete="name"
              value={formData.full_name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-800 mb-1 block">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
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
          <div>
            <label className="text-sm font-medium text-gray-800 mb-1 block">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.confirmPassword ? "border-red-400" : "border-gray-200"
                } focus:outline-none focus:ring-2 focus:ring-orange-300`}
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400"
                onClick={() => setShowConfirmPassword((p) => !p)}
                tabIndex={-1}
              >
                {showConfirmPassword ? "🙈" : "👁️"}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 mt-2">
                {errors.confirmPassword}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="btn-primary w-full py-3 text-lg mt-2"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
        <div className="text-center mt-8">
          <Link
            to="/login"
            className="text-orange-600 font-semibold hover:underline"
          >
            Already have an account?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
