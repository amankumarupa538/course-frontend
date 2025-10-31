import React, {useEffect, useState} from "react";
import Navbar from "../components/Navbar";
import { useParams, Link } from "react-router-dom";
import { getCourseById } from "../api/courseService";

export default function CourseDetailPage(){
  const { id } = useParams();
  const [course,setCourse] = useState(null);
  useEffect(()=>{ getCourseById(id).then(setCourse).catch(()=>setCourse(null)); },[id]);
  if(!course) return <div><Navbar/><div className="container-centered py-5">Loading...</div></div>;
  return (
    <div>
      <Navbar />
      <div className="container-centered py-5">
        <div className="row">
          <div className="col-md-8">
            <img src={course.imageUrl || `https://source.unsplash.com/1000x500/?${encodeURIComponent(course.title)}`} className="img-fluid rounded mb-3" />
            <h2>{course.title}</h2>
            <p className="text-muted">Instructor: {course.instructorName || "Instructor"}</p>
            <p>{course.description}</p>
            <h5>Curriculum</h5>
            <ul>{(course.lessons||[]).map((l,i)=><li key={i}>{l}</li>)}</ul>
          </div>
          <div className="col-md-4">
            <div className="card p-3 card-shadow">
              <h4>₹{course.price}</h4>
              <Link className="btn btn-primary w-100" to={`/checkout/${course.id}`}>Enroll Now</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
