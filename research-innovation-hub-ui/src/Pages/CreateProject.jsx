import { useState } from "react";
import axios from "axios";

function CreateProject() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [domain, setDomain] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5054/api/Project",
        {
          title,
          description,
          domain,
        }
      );

      console.log("Project Created:", response.data);

      alert("Project Created Successfully!");

      setTitle("");
      setDescription("");
      setDomain("");
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("ERROR RESPONSE:", error.response);

      alert("Error Creating Project");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create New Project</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Domain</label>
          <br />
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">
          Create Project
        </button>
      </form>
    </div>
  );
}

export default CreateProject;
