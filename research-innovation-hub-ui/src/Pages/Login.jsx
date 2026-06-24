import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5054/api/Auth/login",
        {
          email,
          password
        }
      );

      console.log("LOGIN RESPONSE:", response.data);

      // Store JWT Token
      localStorage.setItem(
        "token",
        response.data.token
      );

      // Store User Details
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: response.data.id,
          name: response.data.name,
          email: response.data.email,
          role: response.data.role
        })
      );

      console.log(
        "STORED USER:",
        localStorage.getItem("user")
      );

      alert("Login Successful");

      navigate("/dashboard");
    }
    catch (error) {
      console.error(error);

      alert("Invalid Email or Password");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Research Innovation Hub</h1>

      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={handleLogin}>
        Login
      </button>

      <br />
      <br />

      <Link to="/register">
        New User? Register Here
      </Link>

      <br />
      <br />

      <Link to="/forgot-password">
        Forgot Password?
      </Link>
    </div>
  );
}

export default Login;