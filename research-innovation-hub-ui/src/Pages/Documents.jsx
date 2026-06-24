import { useEffect, useState } from "react";
import axios from "axios";

function Documents() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5054/api/Document/all"
      );

      setDocuments(response.data);
    }
    catch (error) {
      console.error(error);
    }
  };

  const deleteDocument = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5054/api/Document/${id}`
      );

      alert("Document Deleted");

      fetchDocuments();
    }
    catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Documents</h1>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "100%"
        }}
      >
        <thead>
          <tr>
            <th>Document Id</th>
            <th>Project Id</th>
            <th>File Name</th>
            <th>File Path</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {documents.map((doc) => (
            <tr key={doc.documentId}>
              <td>{doc.documentId}</td>
              <td>{doc.projectId}</td>
              <td>{doc.fileName}</td>
              <td>{doc.filePath}</td>

              <td>
                <button
                  onClick={() =>
                    deleteDocument(doc.documentId)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Documents;