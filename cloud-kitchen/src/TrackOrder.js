import React, { useEffect, useState } from "react";

function TrackOrder() {
  const [driverLocation, setDriverLocation] = useState([17.385, 78.4867]);
  const [customerLocation] = useState([17.400, 78.480]);

  // 🚴 simulate driver movement
  useEffect(() => {
    const interval = setInterval(() => {
      setDriverLocation((prev) => [
        prev[0] + 0.0005,
        prev[1] + 0.0005,
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>📍 Order Tracking (Simulation)</h2>

      <div style={{
        marginTop: "20px",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        background: "#f9f9f9"
      }}>
        <h3>🚴 Driver Location</h3>
        <p>Latitude: {driverLocation[0].toFixed(5)}</p>
        <p>Longitude: {driverLocation[1].toFixed(5)}</p>
      </div>

      <div style={{
        marginTop: "20px",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        background: "#eef"
      }}>
        <h3>🏠 Customer Location</h3>
        <p>Latitude: {customerLocation[0]}</p>
        <p>Longitude: {customerLocation[1]}</p>
      </div>

      <p style={{ marginTop: "20px", color: "green" }}>
        🚚 Driver is moving towards customer...
      </p>
    </div>
  );
}

export default TrackOrder;