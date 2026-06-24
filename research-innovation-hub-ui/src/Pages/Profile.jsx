import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const userString = localStorage.getItem("user");

      console.log("RAW USER:", userString);

      if (!userString) {
        alert("User not found in localStorage");
        return;
      }

      const user = JSON.parse(userString);

      console.log("PARSED USER:", user);
      console.log("USER ID:", user.id);

      const response = await axios.get(
        `http://localhost:5054/api/Auth/profile/${user.id}`
      );

      console.log("PROFILE RESPONSE:", response.data);

      setProfile(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!profile) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Profile</h1>

      <h3>User Id: {profile.id}</h3>
      <h3>Name: {profile.name}</h3>
      <h3>Email: {profile.email}</h3>
      <h3>Role: {profile.role}</h3>

      <br />

      <button
        onClick={() => {
          window.location.href = "/edit-profile";
        }}
      >
        Edit Profile
      </button>
    </div>
  );
}

export default Profile;