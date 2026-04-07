"use client";
import { useState, useEffect } from "react";
import { Filter, LogOut, Search } from "lucide-react";

export default function EmployeeDashboard() {
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [updateForm, setUpdateForm] = useState({
    status: "",
    resolutionNotes: "",
  });

  useEffect(() => {
    const hostelUser = localStorage.getItem("hostelUser");
    if (!hostelUser) {
      window.location.href = "/employee/login";
      return;
    }

    const userData = JSON.parse(hostelUser);
    if (userData.role !== "employee") {
      window.location.href = "/";
      return;
    }

    setUser(userData);
    fetchComplaints(userData.id);
  }, []);

  useEffect(() => {
    filterComplaints();
  }, [complaints, statusFilter, categoryFilter, searchQuery]);

  const fetchComplaints = async (userId) => {
    try {
      const response = await fetch(
        `/api/hostel/complaints?userId=${userId}&role=employee`,
      );
      const data = await response.json();
      setComplaints(data.complaints || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching complaints:", error);
      setLoading(false);
    }
  };

  const filterComplaints = () => {
    let filtered = [...complaints];

    if (statusFilter !== "all") {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((c) => c.category === categoryFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.description.toLowerCase().includes(query) ||
          c.student_name.toLowerCase().includes(query) ||
          c.roll_no.toLowerCase().includes(query) ||
          c.room_number.toLowerCase().includes(query),
      );
    }

    setFilteredComplaints(filtered);
  };

  const handleUpdateComplaint = async (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    try {
      const response = await fetch(
        `/api/hostel/complaints/${selectedComplaint.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: updateForm.status,
            resolutionNotes: updateForm.resolutionNotes,
          }),
        },
      );

      if (response.ok) {
        alert("Complaint updated successfully!");
        setSelectedComplaint(null);
        setUpdateForm({ status: "", resolutionNotes: "" });
        fetchComplaints(user.id);
      }
    } catch (error) {
      console.error("Error updating complaint:", error);
      alert("Failed to update complaint");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("hostelUser");
    window.location.href = "/";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400";
      case "in-progress":
        return "bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400";
      case "resolved":
        return "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400";
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400";
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case "high":
        return "text-red-600 dark:text-red-400";
      case "medium":
        return "text-orange-600 dark:text-orange-400";
      case "low":
        return "text-blue-600 dark:text-blue-400";
      default:
        return "text-gray-600 dark:text-gray-400";
    }
  };

  if (!user || loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#121212] flex items-center justify-center">
        <div className="font-poppins text-lg text-[#6B717F] dark:text-[#B0B0B0]">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#121212] transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E1E1E] border-b border-[#ECEFF1] dark:border-[#333333] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-montserrat font-bold text-2xl">
                <span className="text-[#20C788] dark:text-[#28D496]">
                  Employee
                </span>
                <span className="text-[#2B3C4E] dark:text-[#E0E0E0]">
                  {" "}
                  Portal
                </span>
              </h1>
              <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0] mt-1">
                {user.name} • Employee ID: {user.identifier}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors font-montserrat font-semibold text-sm"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-[#1E1E1E] border-b border-[#ECEFF1] dark:border-[#333333] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B717F] dark:text-[#B0B0B0]"
                size={18}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by student, roll no, room, or description..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
              />
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
              >
                <option value="all">All Categories</option>
                <option value="cleaning">Cleaning</option>
                <option value="carpentry">Carpentry</option>
                <option value="plumbing">Plumbing</option>
                <option value="electricity">Electricity</option>
                <option value="food">Food</option>
                <option value="others">Others</option>
              </select>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3">
              <div className="font-montserrat font-bold text-2xl text-yellow-600 dark:text-yellow-400">
                {complaints.filter((c) => c.status === "pending").length}
              </div>
              <div className="font-poppins text-xs text-yellow-700 dark:text-yellow-300">
                Pending
              </div>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
              <div className="font-montserrat font-bold text-2xl text-blue-600 dark:text-blue-400">
                {complaints.filter((c) => c.status === "in-progress").length}
              </div>
              <div className="font-poppins text-xs text-blue-700 dark:text-blue-300">
                In Progress
              </div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
              <div className="font-montserrat font-bold text-2xl text-green-600 dark:text-green-400">
                {complaints.filter((c) => c.status === "resolved").length}
              </div>
              <div className="font-poppins text-xs text-green-700 dark:text-green-300">
                Resolved
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Complaints List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredComplaints.length === 0 ? (
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-12 text-center transition-colors">
            <p className="font-poppins text-[#6B717F] dark:text-[#B0B0B0]">
              No complaints found matching your filters
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredComplaints.map((complaint) => (
              <div
                key={complaint.id}
                className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-6 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => {
                  setSelectedComplaint(complaint);
                  setUpdateForm({
                    status: complaint.status,
                    resolutionNotes: complaint.resolution_notes || "",
                  });
                }}
              >
                <div className="grid md:grid-cols-4 gap-4">
                  {/* Student Info */}
                  <div>
                    <div className="font-montserrat font-bold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-1">
                      {complaint.student_name}
                    </div>
                    <div className="font-poppins text-xs text-[#6B717F] dark:text-[#B0B0B0]">
                      Roll No: {complaint.roll_no}
                    </div>
                    <div className="font-poppins text-xs text-[#6B717F] dark:text-[#B0B0B0]">
                      Room: {complaint.room_number}
                    </div>
                  </div>

                  {/* Complaint Details */}
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] capitalize">
                        {complaint.category}
                      </span>
                      <span
                        className={`font-montserrat font-semibold text-xs capitalize ${getUrgencyColor(complaint.urgency)}`}
                      >
                        • {complaint.urgency} urgency
                      </span>
                    </div>
                    <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0] mb-2 line-clamp-2">
                      {complaint.description}
                    </p>
                    <p className="font-poppins text-xs text-[#9CA3AF] dark:text-[#6B717F]">
                      {new Date(complaint.created_at).toLocaleDateString()} at{" "}
                      {new Date(complaint.created_at).toLocaleTimeString()}
                    </p>
                  </div>

                  {/* Status */}
                  <div className="flex items-start justify-end">
                    <span
                      className={`px-4 py-2 rounded-lg text-xs font-montserrat font-semibold ${getStatusColor(complaint.status)}`}
                    >
                      {complaint.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Update Complaint Modal */}
      {selectedComplaint && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedComplaint(null)}
        >
          <div
            className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-montserrat font-bold text-xl text-[#20232A] dark:text-[#E0E0E0] mb-6">
              Update Complaint
            </h2>

            {/* Complaint Details */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-[#262626] rounded-lg">
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <div className="font-montserrat font-semibold text-xs text-[#6B717F] dark:text-[#B0B0B0] mb-1">
                    Student
                  </div>
                  <div className="font-poppins text-sm text-[#20232A] dark:text-[#E0E0E0]">
                    {selectedComplaint.student_name}
                  </div>
                </div>
                <div>
                  <div className="font-montserrat font-semibold text-xs text-[#6B717F] dark:text-[#B0B0B0] mb-1">
                    Room
                  </div>
                  <div className="font-poppins text-sm text-[#20232A] dark:text-[#E0E0E0]">
                    {selectedComplaint.room_number}
                  </div>
                </div>
                <div>
                  <div className="font-montserrat font-semibold text-xs text-[#6B717F] dark:text-[#B0B0B0] mb-1">
                    Category
                  </div>
                  <div className="font-poppins text-sm text-[#20232A] dark:text-[#E0E0E0] capitalize">
                    {selectedComplaint.category}
                  </div>
                </div>
                <div>
                  <div className="font-montserrat font-semibold text-xs text-[#6B717F] dark:text-[#B0B0B0] mb-1">
                    Urgency
                  </div>
                  <div
                    className={`font-poppins text-sm capitalize ${getUrgencyColor(selectedComplaint.urgency)}`}
                  >
                    {selectedComplaint.urgency}
                  </div>
                </div>
              </div>
              <div>
                <div className="font-montserrat font-semibold text-xs text-[#6B717F] dark:text-[#B0B0B0] mb-1">
                  Description
                </div>
                <div className="font-poppins text-sm text-[#20232A] dark:text-[#E0E0E0]">
                  {selectedComplaint.description}
                </div>
              </div>
            </div>

            {/* Update Form */}
            <form onSubmit={handleUpdateComplaint} className="space-y-5">
              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Status *
                </label>
                <select
                  value={updateForm.status}
                  onChange={(e) =>
                    setUpdateForm({ ...updateForm, status: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>

              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Resolution Notes
                </label>
                <textarea
                  value={updateForm.resolutionNotes}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      resolutionNotes: e.target.value,
                    })
                  }
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                  placeholder="Add notes about the resolution..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedComplaint(null)}
                  className="flex-1 px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] text-[#6B717F] dark:text-[#B0B0B0] hover:bg-gray-50 dark:hover:bg-[#262626] font-montserrat font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#20C788] dark:bg-[#28D496] hover:bg-[#1AB377] dark:hover:bg-[#20C788] text-white font-montserrat font-semibold py-3 rounded-lg transition-colors"
                >
                  Update Complaint
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
