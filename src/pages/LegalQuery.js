import React, { useState } from "react";
import "../App.css";

function LegalQuery() {

  const [query, setQuery] = useState("");

  const handleAnalyze = () => {
    alert("Analyzing legal issue...");
  };

  return (

    <div className="details-container">

      {/* Blur background layer */}
      <div className="blur-overlay"></div>

      <div className="modal">

        <h2 className="login-title">Describe Your Legal Concern</h2>

        <p style={{color:"white", fontSize:"14px", marginBottom:"15px"}}>
          Example: "My employer has not paid my salary for 3 months."  
          "My landlord is forcing me to vacate without notice."
        </p>

        <div className="login-container">

          <textarea
            className="login-input"
            rows="4"
            placeholder="Explain your legal situation here..."
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
            style={{resize:"none"}}
          />

          <button
            className="login-submit"
            onClick={handleAnalyze}
          >
            Analyze Legal Issue
          </button>

        </div>

      </div>

    </div>
  );
}

export default LegalQuery;