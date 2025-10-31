import React, {useEffect, useState} from "react";
import Navbar from "../components/Navbar";
import { signup } from "../api/authService";
import { getStates, getCities } from "../api/locationService";
import { useNavigate } from "react-router-dom";

export default function SignupPage(){
  const navigate = useNavigate();
  const [form,setForm] = useState({name:"",email:"",password:"",dob:"",gender:"",city:"",state:"",role:"STUDENT"});
  const [states,setStates] = useState([]); const [cities,setCities] = useState([]);

  useEffect(()=>{ getStates().then(setStates).catch(()=>setStates([])); },[]);
  useEffect(()=>{ if(form.state) getCities(form.state).then(setCities).catch(()=>setCities([])); },[form.state]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await signup(form);
      localStorage.setItem("token", res.token);
      alert("Signup OK");
      navigate("/courses");
    } catch(err){ alert("Signup failed: " + (err.response?.data || err.message)); }
  };

  return (
    <div>
      <Navbar />
      <div className="container-centered d-flex justify-content-center align-items-center" style={{minHeight:"70vh"}}>
        <div className="card p-4 w-100" style={{maxWidth:560}}>
          <h4>Create account</h4>
          <form onSubmit={submit}>
            <div className="row">
              <div className="col-md-6 mb-2"><input className="form-control" placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div>
              <div className="col-md-6 mb-2"><input type="email" className="form-control" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></div>
            </div>
            <div className="row">
              <div className="col-md-4 mb-2"><input type="date" className="form-control" value={form.dob} onChange={e=>setForm({...form,dob:e.target.value})} required/></div>
              <div className="col-md-4 mb-2">
                <select className="form-select" value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})} required>
                  <option value="">Gender</option><option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
              <div className="col-md-4 mb-2">
                <select className="form-select" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
                  <option value="STUDENT">Student</option><option value="INSTRUCTOR">Instructor</option>
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-2">
                <select className="form-select" value={form.state} onChange={e=>setForm({...form,state:e.target.value})} required>
                  <option value="">Select State</option>
                  {states.map(s=> <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="col-md-6 mb-2">
                <select className="form-select" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} required>
                  <option value="">Select City</option>
                  {cities.map(c=> <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <input className="form-control mb-2" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
            <button className="btn btn-primary w-100">Sign Up</button>
          </form>
        </div>
      </div>
    </div>
  );
}
