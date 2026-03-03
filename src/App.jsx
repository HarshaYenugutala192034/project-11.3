import React from "react";

const App = () => {
  const student = {
    name: "Y. Harsha Vardhan",
    registerNo: "2500031726",
    department: "Computer Science Engineering",
  };

  const subjects = [
    { name: "Mathematics", attendance: 82 },
    { name: "Physics", attendance: 91 },
    { name: "Chemistry", attendance: 50 },
    { name: "Data Structures", attendance: 90 },
    { name: "Operating Systems", attendance: 68 },
  ];

  const getColorClasses = (percentage) => {
    if (percentage > 75) {
      return {
        bg: "bg-green-100",
        border: "border-green-600",
        text: "text-green-800",
      };
    } else if (percentage >= 60) {
      return {
        bg: "bg-yellow-100",
        border: "border-yellow-500",
        text: "text-yellow-800",
      };
    } else {
      return {
        bg: "bg-red-100",
        border: "border-red-600",
        text: "text-red-800",
      };
    }
  };

  return (
    <main className="min-h-screen bg-gray-100">

      {/* 🔹 Navigation Bar */}
      <nav className="bg-blue-900 text-white p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center">
          <h1 className="text-2xl font-bold">KL University</h1>

          <div className="mt-2 md:mt-0 text-sm md:text-base">
            <p><span className="font-semibold">Name:</span> {student.name}</p>
            <p><span className="font-semibold">Register No:</span> {student.registerNo}</p>
            <p><span className="font-semibold">Department:</span> {student.department}</p>
          </div>
        </div>
      </nav>

      {/* 🔹 Content Section */}
      <section className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">
          Attendance Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => {
            const colors = getColorClasses(subject.attendance);

            return (
              <div
                key={index}
                className={`${colors.bg} border-l-8 ${colors.border} p-5 rounded-xl shadow-md`}
              >
                <h3 className={`text-lg font-semibold ${colors.text}`}>
                  {subject.name}
                </h3>

                <p className={`mt-2 text-3xl font-bold ${colors.text}`}>
                  {subject.attendance}%
                </p>

                <p className={`mt-1 text-sm ${colors.text}`}>
                  {subject.attendance > 75
                    ? "Good Standing"
                    : subject.attendance >= 60
                    ? "Warning Zone"
                    : "Low Attendance"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

    </main>
  );
};

export default App;