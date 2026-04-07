export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5F1] to-[#D4EDE6] dark:bg-gradient-to-br dark:from-[#0A2A1F] dark:to-[#0F1A14] flex items-center justify-center p-4 transition-colors">
      <div className="max-w-4xl w-full text-center">
        {/* University Logo/Header */}
        <div className="mb-12">
          <h1 className="font-montserrat font-bold text-5xl md:text-6xl mb-4">
            <span className="text-[#20C788] dark:text-[#28D496]">Aditya</span>
            <span className="text-[#2B3C4E] dark:text-[#E0E0E0]">
              {" "}
              University
            </span>
          </h1>
          <p className="font-poppins text-xl text-[#6B717F] dark:text-[#B0B0B0]">
            Hostel Management System
          </p>
        </div>

        {/* Login Options */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Student Portal */}
          <a
            href="/student/login"
            className="group bg-white dark:bg-[#1E1E1E] rounded-xl border-2 border-[#ECEFF1] dark:border-[#333333] p-8 hover:border-[#20C788] dark:hover:border-[#28D496] hover:shadow-xl transition-all duration-200"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-[#20C788]/10 dark:bg-[#28D496]/10 rounded-full flex items-center justify-center group-hover:bg-[#20C788]/20 dark:group-hover:bg-[#28D496]/20 transition-colors">
              <svg
                className="w-8 h-8 text-[#20C788] dark:text-[#28D496]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h2 className="font-montserrat font-semibold text-2xl text-[#20232A] dark:text-[#E0E0E0] mb-2">
              Student Portal
            </h2>
            <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0]">
              Access your hostel services, raise issues, and manage room changes
            </p>
          </a>

          {/* Employee Portal */}
          <a
            href="/employee/login"
            className="group bg-white dark:bg-[#1E1E1E] rounded-xl border-2 border-[#ECEFF1] dark:border-[#333333] p-8 hover:border-[#20C788] dark:hover:border-[#28D496] hover:shadow-xl transition-all duration-200"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-[#20C788]/10 dark:bg-[#28D496]/10 rounded-full flex items-center justify-center group-hover:bg-[#20C788]/20 dark:group-hover:bg-[#28D496]/20 transition-colors">
              <svg
                className="w-8 h-8 text-[#20C788] dark:text-[#28D496]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="font-montserrat font-semibold text-2xl text-[#20232A] dark:text-[#E0E0E0] mb-2">
              Employee Portal
            </h2>
            <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0]">
              Manage complaints, track issues, and maintain hostel operations
            </p>
          </a>
        </div>

        {/* New Student Registration Link */}
        <div className="text-center">
          <p className="font-poppins text-sm text-[#6B717F] dark:text-[#B0B0B0] mb-2">
            New student?
          </p>
          <a
            href="/student/register"
            className="font-montserrat font-semibold text-[#20C788] dark:text-[#28D496] hover:underline"
          >
            Register Here
          </a>
        </div>
      </div>
    </div>
  );
}
