import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditProject() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [domain, setDomain] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchProject();
  }, []);

  const fetchProject = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5054/api/Project/${id}`
      );

      setTitle(response.data.title);
      setDescription(response.data.description);
      setDomain(response.data.domain);
      setStatus(response.data.status);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5054/api/Project/${id}`,
        {
          title,
          description,
          domain,
          status
        }
      );

      alert("Project Updated Successfully");

      navigate("/project");
    } catch (error) {
      console.error(error);
      alert("Error Updating Project");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Project</h1>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <br /><br />

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <br /><br />

        <input
          type="text"
          value={domain}
          onChange={(e) =>
            setDomain(e.target.value)
          }
        />

        <br /><br />

        <input
          type="text"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        />

        <br /><br />

        <button type="submit">
          Update Project
        </button>
      </form>
    </div>
  );
}

export default EditProject;