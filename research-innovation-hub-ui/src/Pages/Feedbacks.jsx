import { useEffect, useState } from "react";
import axios from "axios";

function Feedbacks() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5054/api/Feedback/all"
      );

      setFeedbacks(response.data);
    }
    catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Feedbacks</h1>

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
            <th>Feedback Id</th>
            <th>Project Id</th>
            <th>User Id</th>
            <th>Comments</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          {feedbacks.map((feedback) => (
            <tr key={feedback.feedbackId}>
              <td>{feedback.feedbackId}</td>
              <td>{feedback.projectId}</td>
              <td>{feedback.userId}</td>
              <td>{feedback.comments}</td>
              <td>{feedback.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Feedbacks;