namespace ResearchInnovationHub.API.Models;

public class Update
{
    public int UpdateId { get; set; }

    public int ProjectId { get; set; }

    public string Description { get; set; } = "";

    public int ProgressPercentage { get; set; }

    public DateTime Date { get; set; }
}