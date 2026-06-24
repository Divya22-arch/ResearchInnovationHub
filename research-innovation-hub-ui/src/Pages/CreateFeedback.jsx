import { useState } from "react";
import axios from "axios";

function CreateFeedback() {
  const [projectId, setProjectId] = useState("");
  const [userId, setUserId] = useState("");
  const [comments, setComments] = useState("");
  const [rating, setRating] = useState("");

  const createFeedback = async () => {
    try {
      await axios.post(
        "http://localhost:5054/api/Feedback/create",
        {
          projectId,
          userId,
          comments,
          rating
        }
      );

      alert("Feedback Submitted Successfully");

      setProjectId("");
      setUserId("");
      setComments("");
      setRating("");
    }
    catch (error) {
      console.error(error);
      alert("Error Submitting Feedback");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Feedback</h1>

      <input
        placeholder="Project Id"
        value={projectId}
        onChange={(e) => setProjectId(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="User Id"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Comments"
        value={comments}
        onChange={(e) => setComments(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Rating (1-5)"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      <br /><br />

      <button onClick={createFeedback}>
        Submit Feedback
      </button>
    </div>
  );
}

export default CreateFeedback;