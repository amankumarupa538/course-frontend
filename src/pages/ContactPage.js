import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { contact } from "../api/authService";   // ✅ You imported 'contact'
import { useNavigate } from "react-router-dom";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" , phone: ""});

  // ✅ FIX: Make function async + remove extra braces
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await contact(form);  // ✅ call the correct API function
      alert(
        `Thank you! Your message has been received. Our team will reach out to you soon.`
      );
    } catch (err) {
      alert("Contact submission failed: " + (err.response?.data || err.message));
    }

    setForm({ name: "", email: "", message: "" ,phone: ""});
  };

  return (
    <div>
      <Navbar />
      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "80vh" }}
      >
        <div className="card shadow p-4 w-100" style={{ maxWidth: 600 }}>
          <h3 className="text-center mb-4 fw-bold">Contact Me</h3>

          {/* Personal Info */}
          <div className="mb-4 text-center">
            <h5 className="mb-1">Pragya</h5>
            <p className="text-muted mb-1">Software Engineer</p>
            <p className="mb-0">
              📞 <strong>+91 9123456789</strong>
            </p>
            <p>
              📧 <strong>pragya@example.com</strong>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
             <input
                          type="text"
                          className="form-control mb-3"
                          placeholder="Your phone number"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          required
                        />

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            ></textarea>

            <button className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>
      </div>

      <style>{`
        .card {
          border-radius: 20px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}
