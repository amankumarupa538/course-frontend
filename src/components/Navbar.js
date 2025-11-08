import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar(){
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem("token"); navigate("/"); };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container-centered d-flex justify-content-between align-items-center">
        <div><Link to="/" className="navbar-brand text-primary fw-bold">Pragyan</Link></div>
        <div className="d-flex gap-3">
           <Link to="/about" className="nav-link">About</Link>
          <Link to="/courses" className="nav-link">Courses</Link>
          <Link to="/my-courses" className="nav-link">My Courses</Link>
          <Link to="/contact" className="nav-link">Contact</Link>

          {localStorage.getItem("token") ? (
            <button className="btn btn-outline-secondary btn-sm" onClick={logout}>Logout</button>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-primary btn-sm">click here to Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">click here to Sign Up</Link>


           </>
          )}
        </div>
      </div>
    </nav>
  );
}
