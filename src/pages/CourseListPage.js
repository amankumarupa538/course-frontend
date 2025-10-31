import React, {useEffect, useState} from "react";
import Navbar from "../components/Navbar";
import { getAllCourses } from "../api/courseService";
import { Link } from "react-router-dom";

export default function CourseListPage(){
  const [courses,setCourses] = useState([]);
  useEffect(()=>{ getAllCourses().then(setCourses).catch(()=>setCourses([])); },[]);
  return (
    <div>
      <Navbar />
      <div className="container-centered py-5">
        <h2>Courses</h2>
        <div className="row">
          {courses.map(c => (
            <div className="col-md-4 mb-3" key={c.id}>
              <div className="card card-shadow">
                <img src={c.imageUrl || `https://source.unsplash.com/800x450/?${encodeURIComponent(c.title)}`} className="card-img-top" />
                <div className="card-body">
                  <h5>{c.title}</h5>
                  <p className="text-muted">{c.description?.slice(0,80)}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>₹{c.price}</strong>
                    <Link to={`/courses/${c.id}`} className="btn btn-sm btn-primary">View</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {courses.length===0 && <p>No courses</p>}
        </div>
      </div>
    </div>
  );
}
