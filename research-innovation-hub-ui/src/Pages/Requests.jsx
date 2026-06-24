import { useEffect, useState } from "react";
import axios from "axios";

function Requests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5054/api/Request/all"
      );

      setRequests(response.data);
    } catch (error) {
      console.error(error);
      alert("Error Loading Requests");
    }
  };

  const acceptRequest = async (id) => {
    try {
      await axios.put(
        `http://localhost:5054/api/Request/accept/${id}`
      );

      alert("Request Accepted");

      fetchRequests();
    } catch (error) {
      console.error(error);
      alert("Accept Failed");
    }
  };

  const rejectRequest = async (id) => {
    try {
      await axios.put(
        `http://localhost:5054/api/Request/reject/${id}`
      );

      alert("Request Rejected");

      fetchRequests();
    } catch (error) {
      console.error(error);
      alert("Reject Failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Join Requests</h1>

      {requests.length === 0 ? (
        <h3>No Requests Available</h3>
      ) : (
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
              <th>Request Id</th>
              <th>Project Id</th>
              <th>User Id</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr key={request.requestId}>
                <td>{request.requestId}</td>
                <td>{request.projectId}</td>
                <td>{request.userId}</td>
                <td>{request.status}</td>

                <td>
                  <button
                    onClick={() =>
                      acceptRequest(
                        request.requestId
                      )
                    }
                  >
                    Accept
                  </button>

                  <button
                    onClick={() =>
                      rejectRequest(
                        request.requestId
                      )
                    }
                    style={{
                      marginLeft: "10px"
                    }}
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

export default Requests;