namespace ResearchInnovationHub.API.Models;

public class Feedback
{
    public int FeedbackId { get; set; }

    public int ProjectId { get; set; }

    public int UserId { get; set; }

    public string Comments { get; set; } = "";

    public int Rating { get; set; }
}