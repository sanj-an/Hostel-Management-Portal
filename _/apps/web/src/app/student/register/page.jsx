"use client";
import { useState } from "react";

export default function StudentRegisterPage() {
  const [formData, setFormData] = useState({
    rollNo: "",
    name: "",
    email: "",
    phone: "",
    roomNumber: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/hostel/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: "student",
          identifier: formData.rollNo,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          roomNumber: formData.roomNumber,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Registration failed");
      }

      // Registration successful, redirect to login
      window.location.href = "/student/login?registered=true";
    } catch (err) {
      console.error(err);
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5F1] to-[#D4EDE6] dark:bg-gradient-to-br dark:from-[#0A2A1F] dark:to-[#0F1A14] flex items-center justify-center p-4 transition-colors">
      <div className="max-w-2xl w-full">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-8 shadow-xl transition-colors">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="font-montserrat font-bold text-3xl mb-2">
              <span className="text-[#20C788] dark:text-[#28D496]">
                Student
              </span>
              <span className="text-[#2B3C4E] dark:text-[#E0E0E0]">
                {" "}
                Registration
              </span>
            </h1>
            <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0]">
              Aditya University Hostel Management
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Roll Number */}
            <div>
              <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                Roll Number *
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

            {/* Full Name */}
            <div>
              <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email and Phone */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                  placeholder="Phone number"
                />
              </div>
            </div>

            {/* Room Number */}
            <div>
              <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                Room Number *
              </label>
              <input
                type="text"
                name="roomNumber"
                required
                value={formData.roomNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                placeholder="Enter your room number"
              />
            </div>

            {/* Password */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                  placeholder="Create password"
                />
              </div>
              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                  placeholder="Confirm password"
                />
              </div>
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
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0]">
              Already have an account?{" "}
              <a
                href="/student/login"
                className="font-semibold text-[#20C788] dark:text-[#28D496] hover:underline"
              >
                Login here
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
