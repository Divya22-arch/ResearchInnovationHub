import { useState } from "react";
import axios from "axios";

function CreateDocument() {
  const [projectId, setProjectId] = useState("");
  const [fileName, setFileName] = useState("");
  const [filePath, setFilePath] = useState("");

  const createDocument = async () => {
    try {
      await axios.post(
        "http://localhost:5054/api/Document/create",
        {
          projectId,
          fileName,
          filePath
        }
      );

      alert("Document Created Successfully");
    }
    catch (error) {
      console.error(error);
      alert("Error Creating Document");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Document</h1>

      <input
        placeholder="Project Id"
        value={projectId}
        onChange={(e) =>
          setProjectId(e.target.value)
        }
      />

      <br /><br />

      <input
        placeholder="File Name"
        value={fileName}
        onChange={(e) =>
          setFileName(e.target.value)
        }
      />

      <br /><br />

      <input
        placeholder="File Path / Link"
        value={filePath}
        onChange={(e) =>
          setFilePath(e.target.value)
        }
      />

      <br /><br />

      <button onClick={createDocument}>
        Save Document
      </button>
    </div>
  );
}

export default CreateDocument;