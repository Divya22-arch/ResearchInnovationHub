import { useEffect, useState } from "react";
import axios from "axios";

function Members() {
  const [members, setMembers] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5054/api/Members"
      );

      console.log("MEMBERS:", response.data);

      setMembers(response.data);
    } catch (error) {
      console.error(error);
      alert("Error Fetching Members");
    }
  };

  const addMember = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5054/api/Members",
        {
          projectId: Number(projectId),
          userId: Number(userId),
        }
      );

      alert("Member Added Successfully");

      setProjectId("");
      setUserId("");

      fetchMembers();
    } catch (error) {
      console.error(error);
      alert("Error Adding Member");
    }
  };

  const deleteMember = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this member?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5054/api/Members/${id}`
      );

      alert("Member Deleted Successfully");

      fetchMembers();
    } catch (error) {
      console.error(error);
      alert("Error Deleting Member");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Project Members</h1>

      <form onSubmit={addMember}>
        <div>
          <label>Project Id</label>
          <br />
          <input
            type="number"
            value={projectId}
            onChange={(e) =>
              setProjectId(e.target.value)
            }
            required
          />
        </div>

        <br />

        <div>
          <label>User Id</label>
          <br />
          <input
            type="number"
            value={userId}
            onChange={(e) =>
              setUserId(e.target.value)
            }
            required
          />
        </div>

        <br />

        <button type="submit">
          Add Member
        </button>
      </form>

      <hr />

      <h2>All Members</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "100%",
          textAlign: "center",
        }}
      >
        <thead>
          <tr>
            <th>Member Id</th>
            <th>User Id</th>
            <th>Project Id</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {members.length === 0 ? (
            <tr>
              <td colSpan="4">
                No Members Found
              </td>
            </tr>
          ) : (
            members.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.userId}</td>
                <td>{member.projectId}</td>

                <td>
                  <button
                    onClick={() =>
                      deleteMember(member.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Members;