import React, {useState} from "react";
import Navbar from "../components/Navbar";
import { login } from "../api/authService";
import { useNavigate } from "react-router-dom";

export default function LoginPage(){
  const [form, setForm] = useState({email:"",password:""});
  const navigate = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      localStorage.setItem("token", res.token);
      alert("Logged in");
      navigate("/courses");
    } catch(err){ alert("Login failed: " + (err.response?.data || err.message)); }
  };
  return (
    <div>
      <Navbar />
      <div className="container-centered d-flex justify-content-center align-items-center" style={{minHeight:"70vh"}}>
        <div className="card p-4 w-100" style={{maxWidth:420}}>
          <h4 className="mb-3">Login</h4>
          <form onSubmit={handle}>
            <input className="form-control mb-2" name="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
            <input className="form-control mb-3" name="password" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
            <button className="btn btn-primary w-100">Login</button>
          </form>
          <div className="mt-3 text-center"><a href="/signup">Create account</a></div>
        </div>
      </div>
    </div>
  );
}
