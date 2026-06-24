namespace ResearchInnovationHub.API.Models;

public class Feedback
{
    public int FeedbackId { get; set; }

    public int ProjectId { get; set; }

    public int UserId { get; set; }

    public string Comments { get; set; } = string.Empty;

    public int Rating { get; set; }
}