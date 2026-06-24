import { useState } from "react";
import axios from "axios";

function CreateUpdate() {
const [projectId, setProjectId] = useState("");
const [description, setDescription] = useState("");
const [progressPercentage, setProgressPercentage] = useState("");

const handleSubmit = async (e) => {
e.preventDefault();


try {
  await axios.post(
    "http://localhost:5054/api/Update/create",
    {
      projectId,
      description,
      progressPercentage
    }
  );

  alert("Update Created Successfully");

  setProjectId("");
  setDescription("");
  setProgressPercentage("");
} catch (error) {
  console.log(error);
  alert("Error Creating Update");
}


};

return (
<div style={{ padding: "20px" }}> <h1>Create Update</h1>


  <form onSubmit={handleSubmit}>
    <input
      type="number"
      placeholder="Project Id"
      value={projectId}
      onChange={(e) => setProjectId(e.target.value)}
    />

    <br /><br />

    <textarea
      placeholder="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />

    <br /><br />

    <input
      type="number"
      placeholder="Progress Percentage"
      value={progressPercentage}
      onChange={(e) =>
        setProgressPercentage(e.target.value)
      }
    />

    <br /><br />

    <button type="submit">
      Create Update
    </button>
  </form>
</div>


);
}

export default CreateUpdate;
