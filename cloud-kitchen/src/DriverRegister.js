import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function DriverRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    licenseNumber: "",
    bikeNumber: "",
    location: "",
  });

  const [accepted, setAccepted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!accepted) {
      alert("Please accept Terms & Conditions");
      return;
    }

    try {
      await addDoc(collection(db, "drivers"), {
        ...form,
        createdAt: new Date(),
      });

      navigate("/driver-success");
    } catch (err) {
      console.error(err);
      alert("Error saving driver");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Delivery Partner Registration</h2>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <br /><br />

      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <br /><br />

      <input name="email" placeholder="Email" onChange={handleChange} />
      <br /><br />

      <input name="licenseNumber" placeholder="Driving License Number" onChange={handleChange} />
      <br /><br />

      <input name="bikeNumber" placeholder="Bike Number" onChange={handleChange} />
      <br /><br />

      <input name="location" placeholder="Location" onChange={handleChange} />
      <br /><br />

      <label>
        <input
          type="checkbox"
          checked={accepted}
          onChange={() => setAccepted(!accepted)}
        />
        Accept Terms & Conditions
      </label>

      <br /><br />

      <button onClick={handleSubmit}>Continue</button>
    </div>
  );
}

export default DriverRegister;