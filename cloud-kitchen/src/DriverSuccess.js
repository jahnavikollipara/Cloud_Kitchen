import React from "react";
import { useNavigate } from "react-router-dom";

function DriverSuccess() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Congratulations!</h2>
      <p>You are now part of Cloud Kitchen Delivery</p>

      <button onClick={() => navigate("/driver-dashboard")}>
        Go to Dashboard
      </button>
    </div>
  );
}

export default DriverSuccess;