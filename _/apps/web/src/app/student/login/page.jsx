"use client";
import { useState, useEffect } from "react";

export default function StudentLoginPage() {
  const [formData, setFormData] = useState({
    rollNo: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("registered") === "true") {
        setSuccessMessage("Registration successful! Please login.");
      }
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/hostel/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: "student",
          identifier: formData.rollNo,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Login failed");
      }

      const data = await response.json();

      // Store user data in localStorage
      localStorage.setItem("hostelUser", JSON.stringify(data.user));

      // Redirect to student dashboard
      window.location.href = "/student/dashboard";
    } catch (err) {
      console.error(err);
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5F1] to-[#D4EDE6] dark:bg-gradient-to-br dark:from-[#0A2A1F] dark:to-[#0F1A14] flex items-center justify-center p-4 transition-colors">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-8 shadow-xl transition-colors">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="font-montserrat font-bold text-3xl mb-2">
              <span className="text-[#20C788] dark:text-[#28D496]">
                Student
              </span>
              <span className="text-[#2B3C4E] dark:text-[#E0E0E0]"> Login</span>
            </h1>
            <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0]">
              Enter your credentials to access your hostel portal
            </p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mb-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
              <p className="font-poppins text-sm text-green-600 dark:text-green-400">
                {successMessage}
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Roll Number */}
            <div>
              <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                Roll Number
              </label>
              <input
                type="text"
                name="rollNo"
                required
                value={formData.rollNo}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                placeholder="Enter your roll number"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                placeholder="Enter your password"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                <p className="font-poppins text-sm text-red-600 dark:text-red-400">
                  {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#20C788] dark:bg-[#28D496] hover:bg-[#1AB377] dark:hover:bg-[#20C788] text-white font-montserrat font-semibold py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] focus:ring-offset-2 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0]">
              New student?{" "}
              <a
                href="/student/register"
                className="font-semibold text-[#20C788] dark:text-[#28D496] hover:underline"
              >
                Register here
              </a>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-4 text-center">
          <a
            href="/"
            className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0] hover:text-[#20C788] dark:hover:text-[#28D496]"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
