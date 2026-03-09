import React, { useEffect, useState } from "react";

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

  const [darkMode, setDarkMode] = useState(false);
  const [animatedValues, setAnimatedValues] = useState(
    subjects.map(() => 0)
  );
  const [avgCounter, setAvgCounter] = useState(0);

  const averageAttendance =
    subjects.reduce((acc, s) => acc + s.attendance, 0) /
    subjects.length;

  const highestAttendance = Math.max(
    ...subjects.map((s) => s.attendance)
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValues(subjects.map((s) => s.attendance));
    }, 300);

    let start = 0;
    const counter = setInterval(() => {
      start += 1;
      if (start >= averageAttendance) {
        start = averageAttendance;
        clearInterval(counter);
      }
      setAvgCounter(start);
    }, 20);

    return () => {
      clearTimeout(timer);
      clearInterval(counter);
    };
  }, []);

  const getCardStyles = (percentage) => {
    if (percentage >= 85) {
      return {
        card: "bg-green-50 border-green-200",
        text: "text-green-800",
        progress: "bg-green-500",
      };
    } else if (percentage > 75) {
      return {
        card: "bg-amber-50 border-amber-200",
        text: "text-amber-800",
        progress: "bg-amber-500",
      };
    } else {
      return {
        card: "bg-rose-50 border-rose-200",
        text: "text-rose-800",
        progress: "bg-rose-500",
      };
    }
  };

  return (
    <div className={`${darkMode ? "dark bg-gray-900" : "bg-gray-100"} min-h-screen flex font-sans`}>

      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-md hidden md:block">
        <div className="p-6 border-b dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Admin Panel
          </h2>
        </div>
        <nav className="p-4 space-y-3 text-gray-600 dark:text-gray-300">
          <p className="cursor-pointer">Dashboard</p>
          <p className="cursor-pointer">Attendance</p>
          <p className="cursor-pointer">Reports</p>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mt-4 px-3 py-2 bg-blue-600 text-white rounded-md text-sm"
          >
            Toggle {darkMode ? "Light" : "Dark"} Mode
          </button>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1">

        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700 px-6 py-4">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
            Student Attendance Dashboard
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            {student.name} | {student.department}
          </p>
        </header>

        <main className="p-6">

          {/* Blue Summary Section */}
          <div className="bg-blue-600 text-white rounded-lg p-6 shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">

            <div>
              <p className="text-sm opacity-80">Total Subjects</p>
              <p className="text-3xl font-bold">{subjects.length}</p>
            </div>

            <div>
              <p className="text-sm opacity-80">Average Attendance</p>
              <p className="text-3xl font-bold">
                {avgCounter.toFixed(0)}%
              </p>
            </div>

            <div>
              <p className="text-sm opacity-80">Highest Attendance</p>
              <p className="text-3xl font-bold">
                {highestAttendance}%
              </p>
            </div>

          </div>

          {/* Subject Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {subjects.map((subject, index) => {
              const styles = getCardStyles(subject.attendance);
              return (
                <div
                  key={index}
                  className={`border rounded-lg p-6 shadow-sm ${styles.card}`}
                >
                  <h3 className={`text-lg font-medium ${styles.text}`}>
                    {subject.name}
                  </h3>
                  <p className={`text-2xl font-semibold mt-2 ${styles.text}`}>
                    {subject.attendance}%
                  </p>

                  <div className="mt-4 bg-white rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 transition-all duration-1000 ease-out ${styles.progress}`}
                      style={{ width: `${animatedValues[index]}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Simple Chart */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Attendance Chart
            </h2>
            <div className="space-y-3">
              {subjects.map((subject, index) => (
                <div key={index}>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {subject.name}
                  </p>
                  <div className="bg-gray-200 dark:bg-gray-700 h-3 rounded-full">
                    <div
                      className="bg-blue-600 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${animatedValues[index]}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Export Button */}
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm"
          >
            Export to PDF
          </button>

        </main>
      </div>
    </div>
  );
};

export default App;