namespace ResearchInnovationHub.API.DTOs;

public class UpdateProjectDto
{
    public string Title { get; set; } = "";

    public string Description { get; set; } = "";
    public int ProjectId { get; set; }
    public int ProgressPercentage { get; set; }


    public string Domain { get; set; } = "";

    public string Status { get; set; } = "";
}