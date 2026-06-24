import { useEffect, useState } from "react";
import DashboardChart from "./DashboardChart";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const user =
  JSON.parse(localStorage.getItem("user"));

const role = user?.role;
const name = user?.name;
  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  navigate("/login");
};
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
  try {
    const response = await fetch(
      "http://localhost:5054/api/Dashboard/stats"
    );

    console.log("Status:", response.status);

    const data = await response.json();

    console.log("Dashboard Data:", data);

    setStats(data);
  }
  catch (error) {
    console.error("Dashboard Error:", error);
  }
};
  if (!stats) {
    return <h2>Loading Dashboard...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Research Innovation Hub Dashboard</h1>

      <h3>Total Users: {stats.totalUsers}</h3>
      <h3>Total Projects: {stats.totalProjects}</h3>
      <h3>Total Members: {stats.totalMembers}</h3>
      <h3>Total Feedbacks: {stats.totalFeedbacks}</h3>
      <h3>Total Messages: {stats.totalMessages}</h3>
      <h3>Welcome {name}</h3>
      <h3>Role : {role}</h3>
      <hr />

<h2>System Analytics</h2>

<DashboardChart />

      <hr />

      <button onClick={() => navigate("/project")}>
        View Projects
      </button>

      <button
        onClick={() => navigate("/create-project")}
        style={{ marginLeft: "10px" }}
      >
        Create Project
      </button>

      <button
        onClick={() => navigate("/members")}
        style={{ marginLeft: "10px" }}
      >
        Members
      </button>

      <button
        onClick={() => navigate("/requests")}
        style={{ marginLeft: "10px" }}
      >
        Join Requests
      </button>

      <button
        onClick={() => navigate("/create-feedback")}
        style={{ marginLeft: "10px" }}
      >
        Create Feedback
      </button>

      <button
        onClick={() => navigate("/feedbacks")}
        style={{ marginLeft: "10px" }}
      >
        View Feedbacks
      </button>

      <button
        onClick={() => navigate("/create-update")}
        style={{ marginLeft: "10px" }}
      >
        Create Update
      </button>

      <button
        onClick={() => navigate("/updates")}
        style={{ marginLeft: "10px" }}
      >
        View Updates
      </button>

      <button
        onClick={() => navigate("/create-document")}
        style={{ marginLeft: "10px" }}
      >
        Create Document
      </button>

      <button
        onClick={() => navigate("/documents")}
        style={{ marginLeft: "10px" }}
      >
        View Documents
      </button>

      <button
        onClick={() => navigate("/chat")}
        style={{ marginLeft: "10px" }}
      >
        Chat
      </button>
      <button onClick={logout}>
  Logout
</button>
<button
  onClick={() => navigate("/profile")}
  style={{ marginLeft: "10px" }}
>
  My Profile
</button>
    </div>
  );
}

export default Dashboard;