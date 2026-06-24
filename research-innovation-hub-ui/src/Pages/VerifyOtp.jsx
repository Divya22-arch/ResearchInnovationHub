import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function VerifyOtp() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();

  const verifyOtp = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5054/api/Auth/verify-otp",
        {
          email,
          otp
        }
      );

      alert("OTP Verified");

      navigate("/reset-password", {
        state: { email }
      });
    }
    catch {
      alert("Invalid OTP");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Verify OTP</h2>

      <form onSubmit={verifyOtp}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) =>
            setOtp(e.target.value)
          }
          required
        />

        <br /><br />

        <button type="submit">
          Verify OTP
        </button>
      </form>
    </div>
  );
}

export default VerifyOtp;