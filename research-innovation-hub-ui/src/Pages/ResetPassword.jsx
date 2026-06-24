import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function ResetPassword() {
  const location = useLocation();

  const email = location.state?.email;

  const [newPassword, setNewPassword] =
    useState("");

  const navigate = useNavigate();

  const resetPassword = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5054/api/Auth/reset-password",
        {
          email,
          newPassword
        }
      );

      alert("Password Updated");

      navigate("/login");
    }
    catch {
      alert("Reset Failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Reset Password</h2>

      <form onSubmit={resetPassword}>
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) =>
            setNewPassword(e.target.value)
          }
          required
        />

        <br /><br />

        <button type="submit">
          Update Password
        </button>
      </form>
    </div>
  );
}

export default ResetPassword;