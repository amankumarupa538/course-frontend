import React from "react";
import Navbar from "../components/Navbar";

export default function MyCoursesPage(){
  return (
    <div>
      <Navbar />
      <div className="container-centered py-5">
        <h3>My Courses</h3>
        <p>This will show enrollments once backend is integrated.</p>
      </div>
    </div>
  );
}
