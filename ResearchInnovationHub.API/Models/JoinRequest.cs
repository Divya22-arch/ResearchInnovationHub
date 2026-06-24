namespace ResearchInnovationHub.API.Models;

public class Request
{
    public int RequestId { get; set; }

    public int ProjectId { get; set; }

    public int UserId { get; set; }

    public string Status { get; set; } = "";
}