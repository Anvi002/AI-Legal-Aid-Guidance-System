import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Details() {

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/query");
  };

  return (

    <div className="details-container">

      {/* Blur layer */}
      <div className="blur-overlay"></div>

      <div className="modal">

        <h2 className="login-title">Personal Details</h2>

        <form className="login-container" onSubmit={handleSubmit}>

          <input className="login-input" type="text" placeholder="Full Name" required />

          <input className="login-input" type="number" placeholder="Age" min="1" required />

          <select className="login-input" required>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <select className="login-input" required>
            <option value="">Select Caste</option>
            <option>General</option>
            <option>OBC</option>
            <option>SC/ST</option>
            
          </select>

          <select className="login-input" required>
  <option value="">Select Annual Income</option>
  <option value="<300000">&lt; 300,000</option>
  <option value=">=300000">&ge; 300,000</option>
</select>

          <button className="login-submit" type="submit">
            Submit
          </button>

        </form>

      </div>

    </div>
  );
}

export default Details;