import React from "react";
import Navbar from "../components/Navbar";

// ✅ Import local images from your assets folder
import ceoImg from "../img/photo.JPG";
import ctoImg from "../img/cto.jpg";
import cfoImg from "../img/cfo.jpg";

export default function AboutPage() {
  const leaders = [
    {
      name: "Pragya",
      title: "Chief Executive Officer (CEO)",
      image: ceoImg,
      message:
        "At our company, we believe in innovation with integrity. Every idea matters, and every individual contributes to our success.",
    },
    {
      name: "Anita",
      title: "Chief Technology Officer (CTO)",
      image: ctoImg,
      message:
        "Technology is not just about code—it's about creativity, collaboration, and building solutions that truly help people.",
    },
    {
          name: "Pragya",
          title: "Chief Finance Officer (CFO)",
          image: cfoImg,
          message:
            "At our company, we believe in innovation with integrity. Every idea matters, and every individual contributes to our success.",
        },
  ];

  return (
    <div>
      <Navbar />
      <div className="container py-5">
        <h2 className="text-center mb-5 fw-bold">About Us</h2>

        <div className="row justify-content-center">
          {leaders.map((person, idx) => (
            <div key={idx} className="col-md-5 col-lg-4 mb-4">
              <div className="card text-center shadow-lg border-0 hover-card p-4">
                <img
                  src={person.image}
                  alt={person.name}
                  className="rounded-circle mx-auto mb-3"
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                    border: "4px solid #007bff",
                  }}
                />
                <h4 className="fw-bold">{person.name}</h4>
                <p className="text-muted">{person.title}</p>
                <p className="fst-italic text-secondary">"{person.message}"</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <p className="text-muted">
            We are a team driven by passion, innovation, and purpose. Our goal
            is to create technology that makes life simpler and smarter.
          </p>
        </div>
      </div>

      {/* Inline CSS for card animation */}
      <style>{`
        .hover-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}
