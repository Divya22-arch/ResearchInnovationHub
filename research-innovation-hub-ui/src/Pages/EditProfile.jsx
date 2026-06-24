import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EditProfile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const user =
        JSON.parse(localStorage.getItem("user"));

      const response = await axios.get(
        `http://localhost:5054/api/Auth/profile/${user.id}`
      );

      setName(response.data.name);
      setEmail(response.data.email);
    }
    catch (error) {
      console.error(error);
    }
  };

  const updateProfile = async () => {
    try {
      const user =
        JSON.parse(localStorage.getItem("user"));

      await axios.put(
        `http://localhost:5054/api/Auth/update-profile/${user.id}`,
        {
          name,
          email,
          password
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          name,
          email
        })
      );

      alert("Profile Updated Successfully");

      navigate("/profile");
    }
    catch (error) {
      console.error(error);
      alert("Update Failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Profile</h1>

      <label>Name</label>
      <br />
      <input
        type="text"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <label>Email</label>
      <br />
      <input
        type="email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <br />
      <br />

      <label>New Password</label>
      <br />
      <input
        type="password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={updateProfile}>
        Update Profile
      </button>

      <button
        onClick={() => navigate("/profile")}
        style={{ marginLeft: "10px" }}
      >
        Cancel
      </button>
    </div>
  );
}

export default EditProfile;