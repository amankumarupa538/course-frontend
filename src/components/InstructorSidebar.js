import React from "react";
import { Link, useLocation } from "react-router-dom";

const InstructorSidebar = () => {
  const location = useLocation();

  const linkClasses = (path) =>
    `block px-4 py-2 rounded-md text-sm font-medium ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-50"
    }`;

  return (
    <div className="bg-white w-64 p-5 border-r min-h-screen">
      <h2 className="text-2xl font-bold text-blue-600 mb-8">Instructor</h2>
      <nav className="space-y-2">
        <Link to="/instructor" className={linkClasses("/instructor")}>
          Dashboard
        </Link>
        <Link to="/instructor/add-course" className={linkClasses("/instructor/add-course")}>
          Add New Course
        </Link>
        <Link to="/instructor/earnings" className={linkClasses("/instructor/earnings")}>
          Earnings
        </Link>
      </nav>
    </div>
  );
};

export default InstructorSidebar;
