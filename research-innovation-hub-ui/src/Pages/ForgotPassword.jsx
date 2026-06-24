import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5054/api/Auth/forgot-password",
        {
          email
        }
      );

      alert(
        `OTP Generated Successfully\nOTP: ${response.data.otp}`
      );

      navigate("/verify-otp");
    }
    catch (error) {
      console.error(error);
      alert("User Not Found");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Forgot Password</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <br />
        <br />

        <button type="submit">
          Generate OTP
        </button>
      </form>
    </div>
  );
}

export default ForgotPassword;