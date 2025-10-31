import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function HomePage(){
  return (
    <div>
      <Navbar />
      <header className="py-5 text-white" style={{background:"linear-gradient(90deg,#2563EB,#3B82F6)"}}>
        <div className="container-centered text-center">
          <h1 className="display-5">Learn Anything, Anytime</h1>
          <p className="lead">Explore expert-led courses & upskill today.</p>
          <Link to="/courses" className="btn btn-light">Browse Courses</Link>
        </div>
      </header>
      <main className="container-centered py-5">
        <h2 className="mb-4">Featured courses</h2>
        <div className="row">
          {[1,2,3].map(i => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card card-shadow">
                <img src={`https://source.unsplash.com/800x450/?education,${i}`} className="card-img-top" alt=""/>
                <div className="card-body">
                  <h5 className="card-title">Course {i}</h5>
                  <p className="card-text text-muted">Short summary about the course.</p>
                  <Link to="/courses" className="btn btn-primary">View Courses</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
