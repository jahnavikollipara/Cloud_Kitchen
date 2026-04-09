import React, { useState, useEffect } from "react";
import { auth } from "./firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function CustomerLogin() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);

  const navigate = useNavigate();
  

  useEffect(() => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        "recaptcha-container",
        { size: "invisible" },
        auth
      );
      window.recaptchaVerifier.render();
    }
  }, []);

  const sendOtp = async () => {
    if (!phone || phone.length !== 10) {
      alert("Enter valid phone number ❌");
      return;
    }

    try {
      const appVerifier = window.recaptchaVerifier;

      const result = await signInWithPhoneNumber(
        auth,
        "+91" + phone,
        appVerifier
      );

      setConfirmationResult(result);
      alert("OTP sent ✅");

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const verifyOtp = async () => {
    if (!otp) {
      alert("Enter OTP ❌");
      return;
    }

    try {
      await confirmationResult.confirm(otp);
      alert("Login successful 🎉");
      navigate("/location");
    } catch {
      alert("Invalid OTP ❌");
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.overlay}></div>

      <div style={styles.card}>
        <h2 style={styles.heading}>Cloud Kitchen</h2>
        <p style={styles.subText}>Fresh • Homemade • Healthy</p>

        <input
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={styles.input}
        />

        <button onClick={sendOtp} style={styles.button}>
          Send OTP
        </button>

        <input
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          style={styles.input}
        />

        <button onClick={verifyOtp} style={styles.button}>
          Verify OTP
        </button>

        <div id="recaptcha-container"></div>
      </div>

    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "url('https://www.amarinfotech.com/media/meal_or_catering_service_app-1.jpg') center/cover",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative"
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.6)"
  },

  card: {
    position: "relative",
    zIndex: 2,
    background: "white",
    padding: "30px",
    width: "320px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
  },

  heading: {
    color: "#8b5e3c", // 🌰 your brown color
    marginBottom: "5px"
  },

  subText: {
    color: "gray",
    fontSize: "14px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    background: "#8b5e3c", // 🌰 brown theme
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default CustomerLogin;