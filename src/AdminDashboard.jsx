import React from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1); // Go back one step
  };

  return (
    <div className="card">
      <h2>Welcome to Admin Dashboard</h2>
      <button onClick={goBack}>Go Back</button>
    </div>
  );
}

export default AdminDashboard;