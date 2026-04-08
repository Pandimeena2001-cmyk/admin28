import React from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate successful login
    alert("Login Successful ✅");

    // Redirect to admin page
    navigate("/admin");
  };

  return (
    <div className="card">
      <h2>Login Page</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter Username" required />
        <input type="password" placeholder="Enter Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginPage;