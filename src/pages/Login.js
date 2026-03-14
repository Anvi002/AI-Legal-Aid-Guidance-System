import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate("/details");   // redirect to details page
  };

  return (
    <div className="login-container">

      <h2 className="login-title">Login</h2>

      <input
        className="login-input"
        type="email"
        placeholder="Enter Email"
      />

      <input
        className="login-input"
        type="password"
        placeholder="Enter Password"
      />

      <button
        className="login-submit"
        onClick={handleSubmit}
      >
        Submit
      </button>

    </div>
  );
}

export default Login;