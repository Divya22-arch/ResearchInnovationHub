import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "../api";

function Project() {
const [projects, setProjects] = useState([]);
const [loading, setLoading] = useState(true);
const [keyword, setKeyword] = useState("");

const navigate = useNavigate();

useEffect(() => {
fetchProjects();
}, []);

const fetchProjects = async () => {
try {
const response = await axios.get(
  "http://localhost:5054/api/Project"
);


  setProjects(response.data);
} catch (error) {
  console.error(error);
  alert("API Error Occurred");
} finally {
  setLoading(false);
}


};

const searchProjects = async () => {
if (keyword.trim() === "") {
fetchProjects();
return;
}


try {
  const response = await axios.get(
    `http://localhost:5054/api/Project/search?keyword=${keyword}`
  );

  setProjects(response.data);
} catch (error) {
  console.error(error);
  alert("Search Failed");
}


};

const deleteProject = async (id) => {
const confirmDelete = window.confirm(
"Are you sure you want to delete this project?"
);


if (!confirmDelete) return;

try {
  await axios.delete(
    `http://localhost:5054/api/Project/${id}`
  );

  alert("Project Deleted Successfully");

  fetchProjects();
} catch (error) {
  console.error(error);
  alert("Error Deleting Project");
}
};
const approveProject = async (id) => {
  await axios.put(
    `http://localhost:5054/api/Project/approve/${id}`
  );

  fetchProjects();
};

const rejectProject = async (id) => {
  await axios.put(
    `http://localhost:5054/api/Project/reject/${id}`
  );

  fetchProjects();
};




if (loading) {
return <h2>Loading Projects...</h2>;
}

return (
<div style={{ padding: "20px" }}> <h1>Research Projects</h1>


  <div style={{ marginBottom: "20px" }}>
    <input
      type="text"
      placeholder="Search Project"
      value={keyword}
      onChange={(e) => setKeyword(e.target.value)}
    />

    <button
      onClick={searchProjects}
      style={{ marginLeft: "10px" }}
    >
      Search
    </button>

    <button
      onClick={() => {
        setKeyword("");
        fetchProjects();
      }}
      style={{ marginLeft: "10px" }}
    >
      Reset
    </button>
  </div>

  {projects.length === 0 ? (
    <h3>No Projects Available</h3>
  ) : (
    <table
      border="1"
      cellPadding="10"
      style={{
        borderCollapse: "collapse",
        width: "100%",
      }}
    >
      <thead>
        <tr>
          <th>Project ID</th>
          <th>Title</th>
          <th>Description</th>
          <th>Domain</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {projects.map((project) => (
          <tr key={project.projectId}>
            <td>{project.projectId}</td>
            <td>{project.title}</td>
            <td>{project.description}</td>
            <td>{project.domain}</td>
            <td>{project.status}</td>

            <td>
              <button
                onClick={() =>
                  navigate(
                    `/edit-project/${project.projectId}`
                  )
                }
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteProject(project.projectId)
                }
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>

              <button
                onClick={() =>
                  navigate(
                    `/project-details/${project.projectId}`
                  )
                }
                style={{ marginLeft: "10px" }}
              >
                View Details
              </button>
             <button
  onClick={() => approveProject(project.projectId)}
>
  Approve
</button>

<button
  onClick={() => rejectProject(project.projectId)}
>
  Reject
</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>


);
}

export default Project;
