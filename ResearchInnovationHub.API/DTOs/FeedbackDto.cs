namespace ResearchInnovationHub.API.DTOs;

public class CreateFeedbackDto
{
    public int ProjectId { get; set; }

    public int UserId { get; set; }

    public string Comments { get; set; } = "";

    public int Rating { get; set; }
}