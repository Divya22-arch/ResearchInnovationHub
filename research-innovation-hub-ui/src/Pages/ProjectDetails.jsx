import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function ProjectDetails() {

  const { id } = useParams();

  const [project, setProject] = useState(null);

  useEffect(() => {
    loadProject();
  }, []);

  const loadProject = async () => {
    const response = await axios.get(
      `http://localhost:5054/api/Project/${id}`
    );

    setProject(response.data);
  };

  if (!project)
    return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{project.title}</h1>

      <p>{project.description}</p>

      <p>
        Domain: {project.domain}
      </p>
    </div>
  );
}

export default ProjectDetails;