"use client";
import { useState, useEffect } from "react";
import { AlertCircle, FileText, Home, BarChart3, LogOut } from "lucide-react";

export default function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("raise-issue");
  const [complaints, setComplaints] = useState([]);
  const [polls, setPolls] = useState([]);
  const [roomChangeRequests, setRoomChangeRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Raise Issue Form State
  const [issueForm, setIssueForm] = useState({
    category: "cleaning",
    description: "",
    urgency: "medium",
  });

  // Room Change Form State
  const [roomChangeForm, setRoomChangeForm] = useState({
    preferredRoom: "",
    reason: "",
  });

  useEffect(() => {
    const hostelUser = localStorage.getItem("hostelUser");
    if (!hostelUser) {
      window.location.href = "/student/login";
      return;
    }

    const userData = JSON.parse(hostelUser);
    setUser(userData);
    fetchData(userData.id);
  }, []);

  const fetchData = async (userId) => {
    try {
      const [complaintsRes, pollsRes, roomChangeRes] = await Promise.all([
        fetch(`/api/hostel/complaints?userId=${userId}&role=student`),
        fetch("/api/hostel/polls"),
        fetch(`/api/hostel/room-change?userId=${userId}&role=student`),
      ]);

      const complaintsData = await complaintsRes.json();
      const pollsData = await pollsRes.json();
      const roomChangeData = await roomChangeRes.json();

      setComplaints(complaintsData.complaints || []);
      setPolls(pollsData.polls || []);
      setRoomChangeRequests(roomChangeData.requests || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const handleRaiseIssue = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/hostel/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: user.id,
          category: issueForm.category,
          description: issueForm.description,
          urgency: issueForm.urgency,
        }),
      });

      if (response.ok) {
        alert("Issue raised successfully!");
        setIssueForm({
          category: "cleaning",
          description: "",
          urgency: "medium",
        });
        fetchData(user.id);
      }
    } catch (error) {
      console.error("Error raising issue:", error);
      alert("Failed to raise issue");
    }
  };

  const handleRoomChange = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/hostel/room-change", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: user.id,
          currentRoom: user.room_number,
          preferredRoom: roomChangeForm.preferredRoom,
          reason: roomChangeForm.reason,
        }),
      });

      if (response.ok) {
        alert("Room change request submitted!");
        setRoomChangeForm({ preferredRoom: "", reason: "" });
        fetchData(user.id);
      }
    } catch (error) {
      console.error("Error requesting room change:", error);
      alert("Failed to submit room change request");
    }
  };

  const handleVote = async (pollId, optionId) => {
    try {
      const response = await fetch("/api/hostel/polls/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pollId,
          studentId: user.id,
          optionId,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Vote submitted successfully!");
        fetchData(user.id);
      } else {
        alert(data.error || "Failed to submit vote");
      }
    } catch (error) {
      console.error("Error voting:", error);
      alert("Failed to submit vote");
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
                  Student
                </span>
                <span className="text-[#2B3C4E] dark:text-[#E0E0E0]">
                  {" "}
                  Portal
                </span>
              </h1>
              <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0] mt-1">
                {user.name} • Roll No: {user.identifier} • Room:{" "}
                {user.room_number}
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

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-[#1E1E1E] border-b border-[#ECEFF1] dark:border-[#333333] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8 overflow-x-auto">
            {[
              { id: "raise-issue", label: "Raise Issue", icon: AlertCircle },
              { id: "room-change", label: "Room Change", icon: Home },
              { id: "polls", label: "Polls", icon: BarChart3 },
              { id: "history", label: "Complaint History", icon: FileText },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap font-montserrat font-semibold text-sm ${
                  activeTab === tab.id
                    ? "border-[#20C788] dark:border-[#28D496] text-[#20C788] dark:text-[#28D496]"
                    : "border-transparent text-[#6B717F] dark:text-[#B0B0B0] hover:text-[#20C788] dark:hover:text-[#28D496]"
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Raise Issue Tab */}
        {activeTab === "raise-issue" && (
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-6 transition-colors">
            <h2 className="font-montserrat font-bold text-xl text-[#20232A] dark:text-[#E0E0E0] mb-6">
              Raise an Issue
            </h2>
            <form onSubmit={handleRaiseIssue} className="space-y-5">
              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Category *
                </label>
                <select
                  value={issueForm.category}
                  onChange={(e) =>
                    setIssueForm({ ...issueForm, category: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                >
                  <option value="cleaning">Cleaning</option>
                  <option value="carpentry">Carpentry</option>
                  <option value="plumbing">Plumbing</option>
                  <option value="electricity">Electricity</option>
                  <option value="food">Food</option>
                  <option value="others">Others</option>
                </select>
              </div>

              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Description *
                </label>
                <textarea
                  value={issueForm.description}
                  onChange={(e) =>
                    setIssueForm({ ...issueForm, description: e.target.value })
                  }
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                  placeholder="Describe the issue in detail..."
                />
              </div>

              <div>
                <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                  Urgency Level
                </label>
                <select
                  value={issueForm.urgency}
                  onChange={(e) =>
                    setIssueForm({ ...issueForm, urgency: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#20C788] dark:bg-[#28D496] hover:bg-[#1AB377] dark:hover:bg-[#20C788] text-white font-montserrat font-semibold py-3 rounded-lg transition-colors"
              >
                Submit Issue
              </button>
            </form>
          </div>
        )}

        {/* Room Change Tab */}
        {activeTab === "room-change" && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-6 transition-colors">
              <h2 className="font-montserrat font-bold text-xl text-[#20232A] dark:text-[#E0E0E0] mb-6">
                Request Room Change
              </h2>
              <form onSubmit={handleRoomChange} className="space-y-5">
                <div>
                  <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                    Current Room
                  </label>
                  <input
                    type="text"
                    value={user.room_number}
                    disabled
                    className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-gray-100 dark:bg-[#1A1A1A] text-[#6B717F] dark:text-[#B0B0B0] font-poppins text-sm"
                  />
                </div>

                <div>
                  <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                    Preferred Room *
                  </label>
                  <input
                    type="text"
                    value={roomChangeForm.preferredRoom}
                    onChange={(e) =>
                      setRoomChangeForm({
                        ...roomChangeForm,
                        preferredRoom: e.target.value,
                      })
                    }
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                    placeholder="Enter preferred room number"
                  />
                </div>

                <div>
                  <label className="block font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] mb-2">
                    Reason
                  </label>
                  <textarea
                    value={roomChangeForm.reason}
                    onChange={(e) =>
                      setRoomChangeForm({
                        ...roomChangeForm,
                        reason: e.target.value,
                      })
                    }
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] bg-white dark:bg-[#262626] text-[#20232A] dark:text-[#E0E0E0] font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-[#20C788] dark:focus:ring-[#28D496] transition-colors"
                    placeholder="Reason for room change (optional)"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#20C788] dark:bg-[#28D496] hover:bg-[#1AB377] dark:hover:bg-[#20C788] text-white font-montserrat font-semibold py-3 rounded-lg transition-colors"
                >
                  Submit Request
                </button>
              </form>
            </div>

            {/* Previous Requests */}
            {roomChangeRequests.length > 0 && (
              <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-6 transition-colors">
                <h3 className="font-montserrat font-bold text-lg text-[#20232A] dark:text-[#E0E0E0] mb-4">
                  Your Requests
                </h3>
                <div className="space-y-3">
                  {roomChangeRequests.map((request) => (
                    <div
                      key={request.id}
                      className="p-4 border border-[#ECEFF1] dark:border-[#333333] rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0]">
                          {request.current_room} → {request.preferred_room}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-montserrat font-semibold ${getStatusColor(request.status)}`}
                        >
                          {request.status}
                        </span>
                      </div>
                      {request.reason && (
                        <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0]">
                          {request.reason}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Polls Tab */}
        {activeTab === "polls" && (
          <div className="space-y-6">
            {polls.length === 0 ? (
              <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-12 text-center transition-colors">
                <p className="font-poppins text-[#6B717F] dark:text-[#B0B0B0]">
                  No active polls at the moment
                </p>
              </div>
            ) : (
              polls.map((poll) => (
                <div
                  key={poll.id}
                  className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-6 transition-colors"
                >
                  <h3 className="font-montserrat font-bold text-lg text-[#20232A] dark:text-[#E0E0E0] mb-2">
                    {poll.title}
                  </h3>
                  {poll.description && (
                    <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0] mb-4">
                      {poll.description}
                    </p>
                  )}
                  <div className="space-y-2">
                    {poll.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleVote(poll.id, option.id)}
                        className="w-full text-left px-4 py-3 rounded-lg border border-[#ECEFF1] dark:border-[#333333] hover:border-[#20C788] dark:hover:border-[#28D496] hover:bg-[#20C788]/5 dark:hover:bg-[#28D496]/5 transition-colors font-poppins text-sm text-[#20232A] dark:text-[#E0E0E0]"
                      >
                        {option.option_text}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Complaint History Tab */}
        {activeTab === "history" && (
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#ECEFF1] dark:border-[#333333] p-6 transition-colors">
            <h2 className="font-montserrat font-bold text-xl text-[#20232A] dark:text-[#E0E0E0] mb-6">
              Your Complaints
            </h2>
            {complaints.length === 0 ? (
              <p className="text-center font-poppins text-[#6B717F] dark:text-[#B0B0B0] py-8">
                No complaints yet
              </p>
            ) : (
              <div className="space-y-4">
                {complaints.map((complaint) => (
                  <div
                    key={complaint.id}
                    className="p-4 border border-[#ECEFF1] dark:border-[#333333] rounded-lg hover:bg-gray-50 dark:hover:bg-[#262626] transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-montserrat font-semibold text-sm text-[#20232A] dark:text-[#E0E0E0] capitalize">
                            {complaint.category}
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-montserrat font-semibold ${getStatusColor(complaint.status)}`}
                          >
                            {complaint.status}
                          </span>
                        </div>
                        <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0] mb-2">
                          {complaint.description}
                        </p>
                        <p className="font-poppins text-xs text-[#9CA3AF] dark:text-[#6B717F]">
                          {new Date(complaint.created_at).toLocaleDateString()}{" "}
                          at{" "}
                          {new Date(complaint.created_at).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    {complaint.resolution_notes && (
                      <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="font-montserrat font-semibold text-xs text-green-600 dark:text-green-400 mb-1">
                          Resolution
                        </p>
                        <p className="font-poppins text-sm text-green-700 dark:text-green-300">
                          {complaint.resolution_notes}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
