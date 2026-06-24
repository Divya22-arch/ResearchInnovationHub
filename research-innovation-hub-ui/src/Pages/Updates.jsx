import { useEffect, useState } from "react";
import axios from "axios";

function Updates() {
const [updates, setUpdates] = useState([]);

useEffect(() => {
fetchUpdates();
}, []);

const fetchUpdates = async () => {
const response = await axios.get(
"http://localhost:5054/api/Update/all"
);


setUpdates(response.data);


};

return (
<div style={{ padding: "20px" }}> <h1>Project Updates</h1>


  <table border="1" cellPadding="10">
    <thead>
      <tr>
        <th>Update Id</th>
        <th>Project Id</th>
        <th>Description</th>
        <th>Progress %</th>
        <th>Date</th>
      </tr>
    </thead>

    <tbody>
      {updates.map((update) => (
        <tr key={update.updateId}>
          <td>{update.updateId}</td>
          <td>{update.projectId}</td>
          <td>{update.description}</td>
          <td>{update.progressPercentage}</td>
          <td>{update.date}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>


);
}

export default Updates;
