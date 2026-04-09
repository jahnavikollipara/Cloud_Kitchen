import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function LocationPage() {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState("");
  const [manualAddress, setManualAddress] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported ❌");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setLocation({ lat, lng });

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
          );

          const data = await res.json();

          if (data && data.display_name) {
            setAddress(data.display_name);
          } else {
            setAddress("Address not found");
          }

        } catch (error) {
          console.error(error);
          setAddress("Error fetching address ❌");
        }

        setLoading(false);
      },
      (error) => {
        console.error(error);

        // 🔥 FIX: set location fallback
        setLocation({ lat: "N/A", lng: "N/A" });

        alert("Location denied ❌ Please allow or enter manually");
        setLoading(false);
      }
    );
  }, []);

  const handleConfirm = () => {
    let finalAddress = "";

    if (address && address !== "Error fetching address ❌") {
      finalAddress = address;
    } else if (manualAddress) {
      finalAddress = manualAddress;
    } else {
      alert("Please enter address ❌");
      return;
    }

    localStorage.setItem("userAddress", finalAddress);

    navigate("/foods");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Select Your Location 📍</h2>

      {loading ? (
        <p>Getting your location...</p>
      ) : (
        <div>
          <p><b>Latitude:</b> {location?.lat}</p>
          <p><b>Longitude:</b> {location?.lng}</p>
          <p><b>Address:</b> {address || "Not available"}</p>
        </div>
      )}

      <br />

      <input
        type="text"
        placeholder="Enter address manually"
        value={manualAddress}
        onChange={(e) => setManualAddress(e.target.value)}
        style={{ width: "300px", padding: "10px" }}
      />

      <br /><br />

      <button onClick={handleConfirm}>
        Confirm Location
      </button>
    </div>
  );
}

export default LocationPage;