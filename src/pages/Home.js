import React, { useState } from "react";
import Login from "./Login";
import "../App.css";

function Home() {

  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="home-container">

      {/* Navbar */}
      <div className="navbar">
        <h2 className="logo">⚖ LegaLite</h2>

        <button 
          className="login-btn"
          onClick={() => setShowLogin(true)}
        >
          Login
        </button>
      </div>

      {/* Hero Section */}
      <div className="hero">

        <h1 className="hero-title">
          AI Legal Aid Eligibility & Guidance System
        </h1>

        <p>
          Our project helps citizens understand their legal rights and
          determine whether they are eligible for legal aid. By combining
          rule-based legal knowledge with AI analysis, the system can guide
          users to the correct legal domain and suggest possible actions.
        </p>

        <p>
          This platform simplifies legal assistance for people who may
          not know where to begin when facing a legal issue.
        </p>

      </div>

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay">
          <div className="modal">

            <button
              className="close-btn"
              onClick={() => setShowLogin(false)}
            >
              ✖
            </button>

            <Login />

          </div>
        </div>
      )}

    </div>
  );
}

export default Home;