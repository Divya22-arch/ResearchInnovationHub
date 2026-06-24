import { useEffect, useState } from "react";
import axios from "axios";

function ProfileSummary() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    loadSummary();
  }, []);

  const loadSummary = async () => {
    try {
      const user =
        JSON.parse(localStorage.getItem("user"));

      const response = await axios.get(
        `http://localhost:5054/api/Auth/profile-summary/${user.id}`
      );

      setSummary(response.data);
    }
    catch (error) {
      console.error(error);
    }
  };

  if (!summary)
    return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Profile Summary</h1>

      <h3>Name: {summary.name}</h3>
      <h3>Email: {summary.email}</h3>
      <h3>Role: {summary.role}</h3>

      <hr />

      <h3>Total Projects: {summary.projects}</h3>
      <h3>Total Documents: {summary.documents}</h3>
      <h3>Total Feedbacks: {summary.feedbacks}</h3>
    </div>
  );
}

export default ProfileSummary;